import sympy as sp
from sympy import symbols, Eq, integrate
from core import Formula, SmartSolver, Calculus


# ══════════════════════════════════════════════════════════════════════════════
#                     CH-3  NEWTON'S LAWS OF MOTION
# ══════════════════════════════════════════════════════════════════════════════

class newtons_law_of_motion:

    # ── Symbol declarations ────────────────────────────────────────────────
    (F_avg, pf, pi_sym, tf, ti,
     W, m, g, Fs, k, x, ɵ,
     Ft, a, m1, m2, m3, T, F, L,
     α, β, v1, v2, N, fs, fk, us, uk, Fmin,
     p, J, F_net, v_sym, t1, t2) = symbols(
        "F_avg pf pi tf ti "
        "W m g Fs k x theta "
        "Ft a m1 m2 m3 T F L "
        "alpha beta v1 v2 N fs fk us uk Fmin "
        "p J F_net v t1 t2"
    )

    # ══════════════════════════════════════════════════════════════════════
    #  FORMULA OBJECTS
    # ══════════════════════════════════════════════════════════════════════

    # ── Newton's Laws ──────────────────────────────────────────────────────
    Newton_Second_Law = Formula(
        Eq(F_net, m * a),
        {"F_net":F_net, "m":m, "a":a},
        {"F_net":"N", "m":"kg", "a":"m/s²"}
    )

    # ── Momentum & Impulse ─────────────────────────────────────────────────
    Momentum_Formula = Formula(
        Eq(p, m * v_sym),
        {"p":p, "m":m, "v":v_sym},
        {"p":"kgm/s", "m":"kg", "v":"m/s"}
    )

    Average_Force = Formula(
        Eq(F_avg, (pf - pi_sym) / (tf - ti)),
        {"F_avg":F_avg, "pf":pf, "pi":pi_sym, "tf":tf, "ti":ti},
        {"F_avg":"N", "pf":"kgm/s", "pi":"kgm/s", "tf":"s", "ti":"s"}
    )

    Impulse_Formula = Formula(
        Eq(J, F * (t2 - t1)),
        {"J":J, "F":F, "t1":t1, "t2":t2},
        {"J":"Ns", "F":"N", "t1":"s", "t2":"s"}
    )

    # ── Weight & Springs ───────────────────────────────────────────────────
    Weight_of_body = Formula(
        Eq(W, m*g),
        {"W":W, "m":m, "g":g},
        {"W":"N", "m":"kg", "g":"m/s²"}
    )

    Spring_Force = Formula(
        Eq(Fs, k*x),
        {"Fs":Fs, "k":k, "x":x},
        {"Fs":"N", "k":"N/m", "x":"m"}
    )

    Elongation_in_spring = Formula(
        Eq(x, m*g / k),
        {"m":m, "g":g, "k":k, "x":x},
        {"m":"kg", "g":"m/s²", "k":"N/m", "x":"m"}
    )

    Elongation_in_spring_at_incline = Formula(
        Eq(x, m*g*sp.sin(ɵ) / k), # <--- Removed * sp.pi/180
        {"m":m, "g":g, "k":k, "x":x, "theta":ɵ},
        {"m":"kg", "g":"m/s²", "k":"N/m", "x":"m", "theta":"rad"} # <--- Changed unit to rad
    )

    # ── Connected Bodies ───────────────────────────────────────────────────
    Three_bodies_in_contact = Formula(
        Eq(Ft, (m1+m2+m3)*a),
        {"Ft":Ft, "m1":m1, "m2":m2, "m3":m3, "a":a},
        {"Ft":"N", "m1":"kg", "m2":"kg", "m3":"kg", "a":"m/s²"}
    )

    Tension_in_a_heavy_rope = Formula(
        Eq(T, F*x / L),
        {"F":F, "x":x, "L":L, "T":T},
        {"F":"N", "x":"m", "L":"m", "T":"N"}
    )

    # ── Constraints ────────────────────────────────────────────────────────
    String_Constraint = Formula(
        Eq(v2, v1*sp.cos(ɵ)), # <--- Removed * sp.pi/180
        {"v2":v2, "v1":v1, "theta":ɵ},
        {"v2":"m/s", "v1":"m/s", "theta":"rad"} # <--- Changed unit to rad
    )

    Power_Constraint = Formula(
        Eq(v2*sp.cos(ɵ), v1*sp.cos(β)), # <--- Removed * sp.pi/180
        {"v2":v2, "v1":v1, "theta":ɵ, "beta":β},
        {"v2":"m/s", "v1":"m/s", "theta":"rad", "beta":"rad"} # <--- Changed unit to rad
    )

    # ── Elevator ───────────────────────────────────────────────────────────
    Elevator_problem_rest_const_v = Formula(
        Eq(N, m*g),
        {"N":N, "m":m, "g":g},
        {"N":"N", "m":"kg", "g":"m/s²"}
    )

    Elevator_problem_acc_upwards = Formula(
        Eq(N, m*(a+g)),
        {"N":N, "m":m, "g":g, "a":a},
        {"N":"N", "m":"kg", "g":"m/s²", "a":"m/s²"}
    )

    Elevator_problem_acc_downwards = Formula(
        Eq(N, m*(g-a)),
        {"N":N, "m":m, "g":g, "a":a},
        {"N":"N", "m":"kg", "g":"m/s²", "a":"m/s²"}
    )

    # ── Friction ───────────────────────────────────────────────────────────
    Static_Friction = Formula(
        Eq(fs, us*N),
        {"fs":fs, "us":us, "N":N},
        {"fs":"N", "us":"", "N":"N"}
    )

    Kinetic_Friction = Formula(
        Eq(fk, uk*N),
        {"fk":fk, "uk":uk, "N":N},
        {"fk":"N", "uk":"", "N":"N"}
    )

    Normal_on_incline = Formula(
        Eq(N, m*g*sp.cos(ɵ)), # <--- Removed * sp.pi/180
        {"N":N, "m":m, "g":g, "theta":ɵ},
        {"N":"N", "m":"kg", "g":"m/s²", "theta":"rad"} # <--- Changed unit to rad
    )

    Friction_on_incline = Formula(
        Eq(fs, us*m*g*sp.cos(ɵ)), # <--- Removed * sp.pi/180
        {"fs":fs, "us":us, "m":m, "g":g, "theta":ɵ},
        {"fs":"N", "us":"", "m":"kg", "g":"m/s²", "theta":"rad"} # <--- Changed unit to rad
    )

    Net_force_on_incline_no_friction = Formula(
        Eq(F_net, m*g*sp.sin(ɵ)), # <--- Removed * sp.pi/180
        {"F_net":F_net, "m":m, "g":g, "theta":ɵ},
        {"F_net":"N", "m":"kg", "g":"m/s²", "theta":"rad"} # <--- Changed unit to rad
    )

    Angle_of_repose = Formula(
        Eq(us, sp.tan(ɵ)), # <--- Removed * sp.pi/180
        {"us":us, "theta":ɵ},
        {"us":"", "theta":"rad"} # <--- Changed unit to rad
    )

    Min_Force_Required_to_move_block_on_rough_surface = Formula(
        Eq(Fmin, us / (us**2 + 1)**0.5),
        {"Fmin":Fmin, "us":us},
        {"Fmin":"N", "us":""}
    )

    Acc_of_block_thrown_up_incline = Formula(
        Eq(a, g*sp.sin(ɵ) + us*g*sp.cos(ɵ)), # <--- Removed * sp.pi/180
        {"a":a, "g":g, "theta":ɵ, "us":us},
        {"a":"m/s²", "g":"m/s²", "theta":"rad", "us":""} # <--- Changed unit to rad
    )

    Acc_of_block_thrown_down_incline = Formula(
        Eq(a, g*sp.sin(ɵ) - us*g*sp.cos(ɵ)), # <--- Removed * sp.pi/180
        {"a":a, "g":g, "theta":ɵ, "us":us},
        {"a":"m/s²", "g":"m/s²", "theta":"rad", "us":""} # <--- Changed unit to rad
    )

    # ══════════════════════════════════════════════════════════════════════
    #  CALCULUS HELPERS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def Momentum(v_vec, m):
        result = v_vec.__mul__(m)
        print(f"  P = mv = {result}")
        return result

    @staticmethod
    def f_from_p(p_expr, at_t=None):
        result = Calculus.Force_from_Momentum(p_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def ip_from_f(f_expr, t1, t2):
        return Calculus.impulse_from_force(f_expr, t1, t2)

    @staticmethod
    def v_from_f(f_expr, m_val, t1, t2):
        """Δv = (1/m) ∫[t1→t2] F(t) dt"""
        t = symbols('t')
        impulse = integrate(f_expr, (t, t1, t2))
        delta_v = impulse / m_val
        print(f"  Δv = (1/{m_val}) × ∫[{t1}→{t2}] ({f_expr}) dt")
        print(f"     = (1/{m_val}) × {impulse}")
        print(f"     = {delta_v} m/s")
        return delta_v

    # ══════════════════════════════════════════════════════════════════════
    #  SMART SOLVER
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def smart_solve(known, find):
        """
        Enhanced Smart Solver for Newton's Laws.
        Covers: F=ma, Weight, Momentum, Impulse,
                Spring, Friction, Elevator, Incline.
        """
        F_net,m,a,W,g,p,v_s,J,F,t1,t2,k,x,N,fs,fk,us,uk,theta,pf,pi_s = symbols(
            "F_net m a W g p v J F t1 t2 k x N fs fk us uk theta pf pi"
        )

        formulas = {
            # ── Newton's 2nd Law ──────────────────────────────────────────
            "newton_2nd"            : Eq(F_net, m * a),
            # ── Weight ────────────────────────────────────────────────────
            "weight"                : Eq(W, m * g),
            # ── Momentum & Impulse ────────────────────────────────────────
            "momentum"              : Eq(p, m * v_s),
            "impulse_force_time"    : Eq(J, F * (t2 - t1)),
            "impulse_momentum"      : Eq(J, pf - pi_s),
            "avg_force"             : Eq(F, (pf - pi_s) / (t2 - t1)),
            # ── Spring ────────────────────────────────────────────────────
            "spring_force"          : Eq(F, k * x),
            "spring_elongation"     : Eq(x, W / k),
            "spring_with_weight"    : Eq(x, m*g / k),
            # ── Normal force ──────────────────────────────────────────────
            "normal_flat"           : Eq(N, m * g),
            "normal_incline"        : Eq(N, m*g*sp.cos(theta)), # <--- Removed * sp.pi/180
            # ── Friction ──────────────────────────────────────────────────
            "static_friction"       : Eq(fs, us * N),
            "kinetic_friction"      : Eq(fk, uk * N),
            "angle_repose"          : Eq(us, sp.tan(theta)), # <--- Removed * sp.pi/180
            "static_friction_flat"  : Eq(fs, us * m * g),
            "kinetic_friction_flat" : Eq(fk, uk * m * g),
            "friction_incline"      : Eq(fs, us*m*g*sp.cos(theta)), # <--- Removed * sp.pi/180
            # ── Incline Dynamics ──────────────────────────────────────────
            "net_force_incline"     : Eq(F_net, m*g*sp.sin(theta)), # <--- Removed * sp.pi/180
            "acc_up_incline"        : Eq(a, g*sp.sin(theta) + us*g*sp.cos(theta)), # <--- Removed * sp.pi/180
            "acc_down_incline"      : Eq(a, g*sp.sin(theta) - us*g*sp.cos(theta)), # <--- Removed * sp.pi/180
            # ── Elevator ──────────────────────────────────────────────────
            "elevator_rest"         : Eq(N, m * g),
            "elevator_up"           : Eq(N, m * (g + a)),
            "elevator_down"         : Eq(N, m * (g - a)),
        }

        units = {
            "F_net":"N","m":"kg","a":"m/s²","W":"N","g":"m/s²",
            "p":"kgm/s","v":"m/s","J":"Ns","F":"N",
            "t1":"s","t2":"s","k":"N/m","x":"m",
            "N":"N","fs":"N","fk":"N","us":"","uk":"",
            "theta":"rad","pf":"kgm/s","pi":"kgm/s" # <--- Changed unit to rad
        }

        return SmartSolver.solve(formulas, known, find, units)

    # ══════════════════════════════════════════════════════════════════════
    #  ATWOOD MACHINE
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def atwood_machine(known: dict, find: str):
        """
        Atwood Machine Solver.
        Parameters : known = {"m1":val, "m2":val, "g":val}
                     find  = "a" | "T" | "both"
        """
        m1 = known.get("m1")
        m2 = known.get("m2")
        g  = known.get("g", 9.8)

        print(f"\n{'='*55}")
        print("  ⚙️   ATWOOD MACHINE")
        print(f"{'='*55}")
        print(f"📋 GIVEN:  m1={m1} kg  |  m2={m2} kg  |  g={g} m/s²")

        if m1 > m2:
            print(f"\n⚖️  m1 > m2  →  m1 moves DOWN, m2 moves UP")
            a_val = (m1 - m2) * g / (m1 + m2)
        elif m2 > m1:
            print(f"\n⚖️  m2 > m1  →  m2 moves DOWN, m1 moves UP")
            a_val = (m2 - m1) * g / (m1 + m2)
        else:
            print(f"\n⚖️  m1 = m2  →  Equilibrium  (a = 0)")
            a_val = 0

        T_val = (2 * m1 * m2 * g) / (m1 + m2)

        print(f"\n📐 FORMULAE:")
        print(f"   a = |m1 - m2|·g / (m1 + m2)")
        print(f"   T = 2·m1·m2·g  / (m1 + m2)")
        print(f"\n✅ ANSWERS:")
        print(f"   a = {round(a_val, 4)} m/s²")
        print(f"   T = {round(T_val, 4)} N")
        print(f"{'='*55}\n")

        if find == "a":   return round(a_val, 4)
        elif find == "T": return round(T_val, 4)
        else:             return {"a": round(a_val,4), "T": round(T_val,4)}

    # ══════════════════════════════════════════════════════════════════════
    #  WEDGE PROBLEM
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def wedge_solve(known: dict, find: str):
        """
        Wedge Problem (two masses on inclined planes).
        Parameters : known = {"m1":val,"m2":val,"g":val,"alpha":val,"beta":val} (Angles in radians)
                     find  = "a" | "T" | "both"
        """
        import math

        m1 = known.get("m1")
        m2 = known.get("m2")
        g  = known.get("g", 9.8)
        α  = known.get("alpha")
        β  = known.get("beta")

        if any(v is None for v in [m1, m2, α, β]):
            print("❌ Required: m1, m2, g, alpha, beta")
            return None

        # Radians assumed directly now
        eff1 = m1 * math.sin(α)
        eff2 = m2 * math.sin(β)

        print(f"\n{'='*55}")
        print("  ⚙️   WEDGE PROBLEM  (Two-Incline Pulley)")
        print(f"{'='*55}")
        print(f"📋 GIVEN:  m1={m1}kg  m2={m2}kg  g={g}  α={α}rad  β={β}rad")
        print(f"\n⚖️  m1·sinα = {round(eff1,4)}  |  m2·sinβ = {round(eff2,4)}")

        if eff1 > eff2:
            print(f"   m1 side heavier → m1 DOWN, m2 UP")
            a_val = (eff1 - eff2) * g / (m1 + m2)
        elif eff2 > eff1:
            print(f"   m2 side heavier → m2 DOWN, m1 UP")
            a_val = (eff2 - eff1) * g / (m1 + m2)
        else:
            print(f"   Equilibrium → a = 0")
            a_val = 0

        T_val = (m1 * m2 * g * (math.sin(α) + math.sin(β))) / (m1 + m2)

        print(f"\n📐 FORMULAE:")
        print(f"   a = |m1·sinα - m2·sinβ|·g / (m1+m2)")
        print(f"   T = m1·m2·g·(sinα+sinβ)  / (m1+m2)")
        print(f"\n✅ ANSWERS:")
        print(f"   a = {round(a_val,4)} m/s²")
        print(f"   T = {round(T_val,4)} N")
        print(f"{'='*55}\n")

        if find == "a":   return round(a_val, 4)
        elif find == "T": return round(T_val, 4)
        else:             return {"a": round(a_val,4), "T": round(T_val,4)}

    # ══════════════════════════════════════════════════════════════════════
    #  TABLE + HANGING MASS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def table_hanging_solve(known: dict, find: str):
        """
        m1 on smooth horizontal table, m2 hanging.
        Parameters : known = {"m1":val, "m2":val, "g":val}
                     find  = "a" | "T" | "both"
        """
        m1 = known.get("m1")
        m2 = known.get("m2")
        g  = known.get("g", 9.8)

        a_val = m2 * g / (m1 + m2)
        T_val = m1 * m2 * g / (m1 + m2)

        print(f"\n{'='*55}")
        print("  ⚙️   TABLE + HANGING MASS")
        print(f"{'='*55}")
        print(f"📋 GIVEN:  m1(table)={m1}kg  m2(hang)={m2}kg  g={g}m/s²")
        print(f"\n📐 FORMULAE:")
        print(f"   a = m2·g     / (m1+m2)")
        print(f"   T = m1·m2·g  / (m1+m2)")
        print(f"\n✅ ANSWERS:")
        print(f"   a = {round(a_val,4)} m/s²")
        print(f"   T = {round(T_val,4)} N")
        print(f"{'='*55}\n")

        if find == "a":   return round(a_val, 4)
        elif find == "T": return round(T_val, 4)
        else:             return {"a": round(a_val,4), "T": round(T_val,4)}

    # ══════════════════════════════════════════════════════════════════════
    #  ROUGH INCLINE SOLVER
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def incline_friction_solve(known: dict, find: str):
        """
        Block on rough incline.
        Parameters : known = {"m":val,"g":val,"theta":val (radians),
                               "us"|"uk":val,"direction":"up"/"down"}
                     find  = "a" | "N" | "f"
        """
        import math

        m     = known.get("m")
        g     = known.get("g", 9.8)
        theta = known.get("theta") # Expected in radians now
        mu    = known.get("us", known.get("uk", 0))
        dirn  = known.get("direction", "down")

        # No math.radians conversion anymore
        N_val = m * g * math.cos(theta)
        f_val = mu * N_val

        if dirn == "up":
            a_val = g*(math.sin(theta) + mu*math.cos(theta))
            case  = "Thrown UP  →  friction acts DOWN"
        else:
            a_val = g*(math.sin(theta) - mu*math.cos(theta))
            case  = "Sliding DOWN  →  friction acts UP"

        print(f"\n{'='*55}")
        print("  ⚙️   BLOCK ON ROUGH INCLINE")
        print(f"{'='*55}")
        print(f"📋 GIVEN:  m={m}kg  g={g}  θ={theta}rad  μ={mu}  dir={dirn}")
        print(f"\n   Case : {case}")
        print(f"\n   N = m·g·cosθ  =  {round(N_val,4)} N")
        print(f"   f = μ·N       =  {round(f_val,4)} N")
        print(f"   a             =  {round(a_val,4)} m/s²")
        print(f"\n✅ ANSWERS:  N={round(N_val,4)} N  |  f={round(f_val,4)} N  |  a={round(a_val,4)} m/s²")
        print(f"{'='*55}\n")

        results = {"a": round(a_val,4), "N": round(N_val,4), "f": round(f_val,4)}
        return results.get(find, results)