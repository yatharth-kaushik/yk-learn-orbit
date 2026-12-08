from sympy import symbols, Eq, solve, pi, diff, integrate, sqrt, sin, cos, tan, acos, asin, atan, atan2, Matrix
import sympy as sp


# ══════════════════════════════════════════════════════════════════════════════
#                              FORMULA CLASS
# ══════════════════════════════════════════════════════════════════════════════

from sympy import *
import re as _re

class Formula:
    def __init__(self, equation, variables, units):
        if isinstance(equation, list):
            self.equations = equation
            self.equation  = equation[0]
        else:
            self.equations = [equation]
            self.equation  = equation

        self.variables = variables
        self.units     = units

    def solve(self, known, find):

        print("\n" + "="*60)

        # ── GIVEN ─────────────────────────────────────────────────
        print("📋 GIVEN:")
        for k, v in known.items():
            unit = self.units.get(k, "")
            print(f"   {k} = {v} {unit}")

        print(f"\n🔍 FIND: {find}")

        find_var = self.variables.get(find)

        if find_var is None:
            print(f"\n❌ Unknown variable: {find}")
            print("="*60 + "\n")
            return None

        # ── Try each equation ──────────────────────────────────────
        for eq in self.equations:

            eq_sub = eq.subs([
                (self.variables[k], v)
                for k, v in known.items()
                if k in self.variables
            ])

            if find_var not in eq_sub.free_symbols:
                continue

            try:
                ans = solve(eq_sub, find_var)
                if not ans:
                    continue

                real_ans = [s for s in ans if getattr(s, "is_real", True) and I not in s.atoms()]
                pos_ans = [s for s in real_ans if getattr(s, "is_positive", False) or (s.is_number and float(s.evalf()) > 0)]
                answer = pos_ans[0] if pos_ans else (real_ans[0] if real_ans else ans[0])

                original_lhs = eq.lhs
                original_rhs = eq.rhs

                lhs_has_find = find_var in original_lhs.free_symbols
                rhs_has_find = find_var in original_rhs.free_symbols

                # ── Check rearrangement needed ─────────────────────
                if lhs_has_find and original_lhs != find_var:
                    rearranged = Eq(find_var, answer)
                    need_rearrange = True
                elif rhs_has_find:
                    sol_list = solve(eq, find_var)
                    chosen_sol = None
                    if sol_list:
                        sub_pairs = [(self.variables[k], v) for k, v in known.items() if k in self.variables]
                        for cand in sol_list:
                            try:
                                if abs(float(cand.subs(sub_pairs).evalf()) - float(answer.evalf())) < 1e-6:
                                    chosen_sol = cand
                                    break
                            except Exception:
                                pass
                        if chosen_sol is None:
                            chosen_sol = sol_list[-1]
                    rearranged = Eq(find_var, chosen_sol) if chosen_sol is not None else None
                    need_rearrange = rearranged is not None
                else:
                    rearranged     = None
                    need_rearrange = False

                # ── Step numbers decide karo ───────────────────────
                if need_rearrange:
                    step_sub     = 3
                    step_simp    = 4
                    step_ans     = 5
                else:
                    step_sub     = 2
                    step_simp    = 3
                    step_ans     = 4

                # ── STEP 1: Original Formula ───────────────────────
                print("\n" + "-"*60)
                print("📐 STEP 1 — FORMULA:")
                print(f"   {eq.lhs} = {eq.rhs}")

                # ── STEP 2: Rearranged (if needed) ─────────────────
                if need_rearrange:
                    print("\n📐 STEP 2 — REARRANGED:")
                    print(f"   {rearranged.lhs} = {rearranged.rhs}")

                # ── STEP 3/2: Substitution ─────────────────────────
                print(f"\n📝 STEP {step_sub} — SUBSTITUTION:")

                if need_rearrange:
                    display_rhs = rearranged.rhs
                    display_lhs = rearranged.lhs
                else:
                    display_rhs = original_rhs
                    display_lhs = original_lhs

                # Substituted expression (for evaluation)
                sub_expr = display_rhs
                for k, v in known.items():
                    if k in self.variables:
                        sub_expr = sub_expr.subs(self.variables[k], v)

                # Substitution string (for display) — replace whole symbol tokens longest-first
                sub_str = str(display_rhs)
                sub_items = sorted(
                    ((str(self.variables[k]), v) for k, v in known.items() if k in self.variables),
                    key=lambda item: len(item[0]),
                    reverse=True,
                )
                for sym_str, v in sub_items:
                    disp_v = round(v, 4) if isinstance(v, float) else v
                    sub_str = _re.sub(rf"\b{_re.escape(sym_str)}\b", f"({disp_v})", sub_str)

                print(f"   {display_lhs} = {sub_str}")

                # ── STEP 4/3: Simplify ─────────────────────────────
                simplified = simplify(sub_expr)
                str_sub    = str(sub_expr)
                str_simp   = str(simplified)

                print(f"\n🔢 STEP {step_simp} — SIMPLIFY:")

                if str_sub != str_simp and str(simplified) != str(answer):
                    print(f"   {display_lhs} = {simplified}")
                else:
                    print(f"   {display_lhs} = {sub_expr}")

                # ── STEP 5/4: Answer ───────────────────────────────
                print(f"\n✅ STEP {step_ans} — ANSWER:")

                try:
                    result = round(float(answer), 4)
                except (TypeError, ValueError):
                    result = answer

                unit = self.units.get(find, "")
                print(f"   {find} = {result} {unit}")
                print("="*60 + "\n")
                return result

            except Exception:
                continue

        print(f"\n❌ Could not solve for '{find}'")
        print("="*60 + "\n")
        return None


# ══════════════════════════════════════════════════════════════════════════════
#                            SMART SOLVER CLASS
# ══════════════════════════════════════════════════════════════════════════════

class SmartSolver:

    @staticmethod
    def solve(formulas_dict, known, find, units_dict, max_iterations=20):

        from sympy import pi, I

        # ── Setup ──────────────────────────────────────────────────
        vals          = {Symbol(k): v for k, v in known.items()}
        find_symbol   = Symbol(find)
        solved_order  = []   # track solve order for display
        unit          = units_dict.get(find, "")

        print("\n" + "="*60)
        print(f"  🎯 FIND  : {find} [{unit}]")
        print(f"  📥 GIVEN : {list(known.keys())}")
        print("="*60)

        # ── Already known? ─────────────────────────────────────────
        if find_symbol in vals:
            print(f"\n  ℹ️  '{find}' is already in given values.")
            val = vals[find_symbol]
            print(f"\n✅ ANSWER: {find} = {round(val,4)} {unit}")
            return f"{find} = {round(val,4)} {unit}"

        # ── Iterative solving ──────────────────────────────────────
        for iteration in range(max_iterations):
            made_progress = False

            for name, formula in formulas_dict.items():

                formula_vars = list(formula.free_symbols)
                unknowns     = [v for v in formula_vars if v not in vals]

                # Only proceed if exactly 1 unknown
                if len(unknowns) != 1:
                    continue

                target = unknowns[0]

                # Skip if already solved
                if target in vals:
                    continue

                # ── Substitute known values ────────────────────────
                eq_sub = formula.subs(list(vals.items()))

                try:
                    sol = solve(eq_sub, target)

                    if not sol:
                        continue

                    # ── Filter solutions ───────────────────────────
                    # 1. Remove complex solutions
                    real_solutions = [
                        s for s in sol
                        if s.is_real and I not in s.atoms()
                    ]

                    if not real_solutions:
                        continue

                    # 2. Prefer positive solutions (physics context)
                    positive_solutions = [
                        s for s in real_solutions
                        if s.is_positive or float(s.evalf()) > 0
                    ]

                    chosen = (
                        positive_solutions[0]
                        if positive_solutions
                        else real_solutions[0]
                    )

                    raw_val = chosen.evalf()

                    # ── Unit-aware angle conversion ────────────────
                    target_unit = units_dict.get(str(target), "")
                    if target_unit == "deg":
                        val = float(raw_val * 180 / pi)
                    else:
                        val = float(raw_val)

                    # ── Store result ───────────────────────────────
                    vals[target]  = val
                    solved_order.append((name, target, val, target_unit, formula, eq_sub))
                    made_progress = True

                    # ── Display step ───────────────────────────────
                    step_num = len(solved_order)
                    print(f"\n  📐 STEP {step_num} — [{name}]")
                    print(f"  {'─'*50}")
                    print(f"     Formula    : {formula} = 0")

                    # Clean substitution display
                    sub_display = formula
                    for sym, v in vals.items():
                        if sym != target:
                            sub_display = sub_display.subs(sym, round(v, 4))
                    print(f"     Substitute : {sub_display} = 0")
                    print(f"     Solving for: {target}")
                    print(f"  ✓  {target} = {round(val, 4)} {target_unit}")

                    # ── Early exit if target found ─────────────────
                    if target == find_symbol:
                        print("\n" + "="*60)
                        print(f"✅ ANSWER  : {find} = {round(val,4)} {unit}")
                        print(f"📊 SOLVED  : {len(solved_order)} step(s)")
                        print(f"🔁 ITERATION: {iteration+1}")
                        print("="*60 + "\n")
                        return f"{find} = {round(val,4)} {unit}"

                except Exception as ex:
                    continue

            # No new variables solved this iteration
            if not made_progress:
                print(f"\n  ⚠️  No progress at iteration {iteration+1}. Stopping.")
                break

        # ── Final check ────────────────────────────────────────────
        if find_symbol in vals:
            val = vals[find_symbol]
            print("\n" + "="*60)
            print(f"✅ ANSWER  : {find} = {round(val,4)} {unit}")
            print(f"📊 SOLVED  : {len(solved_order)} step(s)")
            print("="*60 + "\n")
            return f"{find} = {round(val,4)} {unit}"

        # ── Failed ─────────────────────────────────────────────────
        print("\n" + "="*60)
        print(f"❌ FAILED  : Cannot solve for '{find}'")

        solved_names  = [str(s[1]) for s in solved_order]
        unsolved_vars = [
            str(v) for v in Symbol(find).free_symbols
            if str(v) not in known and str(v) not in solved_names
        ]

        if solved_order:
            print(f"   Managed to solve : {solved_names}")
        print(f"   Still missing    : {[find]}")
        print(f"   Available given  : {list(known.keys())}")
        print("="*60 + "\n")
        return f"❌ Cannot solve for '{find}'"

# ══════════════════════════════════════════════════════════════════════════════
#                             CALCULUS CLASS
# ══════════════════════════════════════════════════════════════════════════════

class Calculus:
    t = symbols('t')

    @staticmethod
    def differentiate(expr, var=None, order=1):
        if var is None: var = Calculus.t
        result = diff(expr, var, order)
        sup = {1:"", 2:"²", 3:"³"}.get(order, str(order))
        print(f"  d{sup}/d{var}{sup}  ({expr})  =  {result}")
        return result

    @staticmethod
    def evaluate_at(expr, val, var=None):
        if var is None: var = Calculus.t
        result = expr.subs(var, val)
        print(f"  ({expr})  at  {var} = {val}  →  {result}")
        return result

    @staticmethod
    def integrate_indefinite(expr, var=None):
        if var is None: var = Calculus.t
        result = integrate(expr, var)
        print(f"  ∫ ({expr}) d{var}  =  {result}  +  C")
        return result

    @staticmethod
    def integrate_definite(expr, lower, upper, var=None):
        if var is None: var = Calculus.t
        result = integrate(expr, (var, lower, upper))
        print(f"  ∫[{lower}→{upper}] ({expr}) d{var}  =  {result}")
        return result

    @staticmethod
    def Force_from_Momentum(p_expr, var=None):
        if var is None: var = Calculus.t
        result = diff(p_expr, var)
        print(f"  F = dp/dt   of  ({p_expr})  =  {result}")
        return result

    @staticmethod
    def velocity_from_position(x_expr, var=None):
        if var is None: var = Calculus.t
        result = diff(x_expr, var)
        print(f"  v = dx/dt   of  ({x_expr})  =  {result}")
        return result

    @staticmethod
    def acceleration_from_velocity(v_expr, var=None):
        if var is None: var = Calculus.t
        result = diff(v_expr, var)
        print(f"  a = dv/dt   of  ({v_expr})  =  {result}")
        return result

    @staticmethod
    def acceleration_from_position(x_expr, var=None):
        if var is None: var = Calculus.t
        result = diff(x_expr, var, 2)
        print(f"  a = d²x/dt²  of  ({x_expr})  =  {result}")
        return result

    @staticmethod
    def displacement_from_velocity(v_expr, t1, t2, var=None):
        if var is None: var = Calculus.t
        result = integrate(v_expr, (var, t1, t2))
        print(f"  s = ∫[{t1}→{t2}] ({v_expr}) dt  =  {result}")
        return result

    @staticmethod
    def impulse_from_force(f_expr, t1, t2, var=None):
        if var is None: var = Calculus.t
        result = integrate(f_expr, (var, t1, t2))
        print(f"  J = ∫[{t1}→{t2}] ({f_expr}) dt  =  {result}")
        return result

    @staticmethod
    def velocity_from_acceleration(a_expr, t1, t2, var=None):
        if var is None: var = Calculus.t
        result = integrate(a_expr, (var, t1, t2))
        print(f"  Δv = ∫[{t1}→{t2}] ({a_expr}) dt  =  {result}")
        return result


# ══════════════════════════════════════════════════════════════════════════════
#                              VECTOR CLASS
# ══════════════════════════════════════════════════════════════════════════════

class Vector:
    i_hat = Matrix([1, 0, 0])
    j_hat = Matrix([0, 1, 0])
    k_hat = Matrix([0, 0, 1])

    def __init__(self, x=0, y=0, z=0):
        self.x = x
        self.y = y
        self.z = z
        self._m = x*Vector.i_hat + y*Vector.j_hat + z*Vector.k_hat

    def __repr__(self):
        def _part(val, hat):
            if isinstance(val, sp.Basic) and not val.is_number:
                return f"({val}){hat}"
            try:
                fv = float(val)
            except Exception:
                return f"({val}){hat}"
            if fv == 0:
                return ""
            sign = "+ " if fv >= 0 else "- "
            mag  = abs(fv)
            s    = str(int(mag)) if mag == int(mag) else str(round(mag, 4))
            return f"{sign}{s}{hat}"
        parts = [p for p in [_part(self.x,"î"), _part(self.y,"ĵ"), _part(self.z,"k̂")] if p]
        if not parts: return "(0)"
        s = " ".join(parts).lstrip("+").strip()
        return f"{s}"

    def magnitude(self):
        mag = sp.simplify(self._m.norm())
        return mag

    def unit_vector(self):
        mag = self._m.norm()
        ux, uy, uz = [sp.simplify(c) for c in self._m / mag]
        res = Vector(ux, uy, uz)
        return res

    def __add__(self, other):
        res = Vector(self.x+other.x, self.y+other.y, self.z+other.z)
        return res

    def __sub__(self, other):
        res = Vector(self.x-other.x, self.y-other.y, self.z-other.z)
        return res

    def __mul__(self, scalar):
        res = Vector(self.x*scalar, self.y*scalar, self.z*scalar)
        return res

    def __rmul__(self, scalar):
        return self.__mul__(scalar)

    def dot(self, other):
        res = sp.simplify(self._m.dot(other._m))
        return res

    def cross(self, other):
        raw = self._m.cross(other._m)
        res = Vector(*[sp.simplify(c) for c in raw])
        return res

    def angle_between(self, other):
        cos_t = self._m.dot(other._m) / (self._m.norm() * other._m.norm())
        theta = sp.deg(sp.acos(sp.simplify(cos_t)))
        return theta

    @staticmethod
    def from_mag_angle(magnitude, angle_deg):
        ar  = sp.rad(angle_deg)
        x   = sp.N(magnitude * sp.cos(ar), 4)
        y   = sp.N(magnitude * sp.sin(ar), 4)
        res = Vector(x, y, 0)
        return res

    def differentiate(self, var=None):
        if var is None: var = symbols('t')
        res = Vector(diff(self.x, var), diff(self.y, var), diff(self.z, var))
        return res

    def integrate(self, lower=None, upper=None, var=None):
        if var is None: var = symbols('t')
        if lower is not None and upper is not None:
            res = Vector(
                integrate(self.x, (var, lower, upper)),
                integrate(self.y, (var, lower, upper)),
                integrate(self.z, (var, lower, upper))
            )
        else:
            res = Vector(
                integrate(self.x, var),
                integrate(self.y, var),
                integrate(self.z, var)
            )
        return res