import sympy as sp
from sympy import symbols , Eq , integrate , diff , solve
from core import Formula, SmartSolver,Calculus,Vector

class Work_Power_Energy : 
    W,F,s,theta,m,g,h,k,xf,xi,v,E,p,Ef,Ei,U,x,Uf,Ui,P = symbols("W F s theta m g h k xf xi v E p Ef Ei U x Uf Ui P")
    
    @staticmethod
    def Work_done_variable(F_expr,s1,s2,theta,var="s"):
            s = symbols("s")
            print("\n" + "="*70)
            print("🔧 WORK DONE BY VARIABLE FORCE")
            print("="*70)
            
            # Given
            print("\n📋 GIVEN:")
            print(f"   Force function: F({var}) = {F_expr}")
            print(f"   Initial displacement: {var}₁ = {s1}")
            print(f"   Final displacement: {var}₂ = {s2}")
            print(f"   Angle (in rad) = {theta} ")
            
            # Formula
            print("\n📐 FORMULA:")
            print(f" W = ∫F x ds x cos(θ)")
            print(f" W = ∫[s₁→s₂] F({var}) d{var} cos(θ)")
            print(f"\n📝 STEP 1 - SUBSTITUTION:")
            print(f"   W = ∫[s₁→s₂] ({F_expr}) d{var} cos({theta})")
            print(f"\n🔢 STEP 2 - INDEFINITE INTEGRATION:")
            expr_after_integration = Calculus.integrate_indefinite(F_expr,s)
            print(f"W = ∫[{s1}→{s2}] {F_expr} ds cos({theta}) = {expr_after_integration}")
            print(f"\n📌 STEP 3 - APPLY LIMITS:")
            result = Calculus.integrate_definite(F_expr,s1,s2,var="s")
            print(f"W = ∫[{s1}→{s2}] {expr_after_integration} ds cos({theta}) = {result*sp.cos(theta)}") # <--- Removed * sp.pi/180
            print(f"W = {result} cos({theta}) = {result*sp.cos(theta)}") # <--- Removed * sp.pi/180
            return result * sp.cos(theta)
            
    Work_done_Constant = Formula(
        Eq(W,F*s*sp.cos(theta)), # <--- Removed * sp.pi/180
        {"W" : W , "F" : F , "s" : s , "theta" : theta},
        {"W" : "J" , "F" : "N" , "s" : "m" , "theta" : "rad"} # <--- Changed to rad
    )
    Work_done_Gravitation = Formula(
        Eq(W,m*g*h),
        {"W" : W , "m" : m , "h" : h , "g" : g},
        {"W" : "J" , "m" : "kg" , "h" : "m" , "g" : "m/s²"} # <--- Standardized to kg
    )
    Work_done_Friction = Formula(
        Eq(W,-(F*s)),
        {"W" : W , "F" : F , "s" : s},
        {"W" : "J" , "F" : "N" , "s" : "m"}
    )
    Work_done_Spring_Force = Formula(
          Eq(W,-(0.5*k*((xf**2)-(xi**2)))),
          {"W" : W , "xf" : xf , "xi" : xi , "k" : k},
          {"W" : "J" , "xf" : "m" , "xi" : "m" , "k" : "N/m"},
    )
    Kinetic_Energy = Formula(
        Eq(E,0.5*m*v**2),
        {"E" : E , "m" : m , "v" : v},
        {"E" : "J" , "m" : "kg" , "v" : "m/s"} # <--- Standardized to kg
    )
    Relation_momentum_energy = Formula(
        Eq(p,(2*m*E)**0.5),
        {"p" : p , "m" : m , "E" : E},
        {"p" : "kgm/s" , "m" : "kg" , "E" : "J"}, # <--- Standardized to kg
    )
    Work_Energy_Theorem = Formula(
        Eq(W,Ef-Ei), 
        {"W" : W , "Ef" : Ef , "Ei" : Ei},
        {"W" : "J" , "Ef" : "J" , "Ei" : "J"}
    )
    @staticmethod
    def Force_from_potential_energy(expr,x,y,z,eval_x = None , eval_y = None , eval_z = None):
        if eval_x is not None and eval_y is not None and eval_z is not None:
            print("Force From Potential Energy\n")
            print("📋 Given")
            print(f"U = {expr}\nx = {eval_x}\ny = {eval_y}\nz = {eval_z}")
            print("📐Formula")
            print(f"Fx = -∂U/∂x  (Partial derivative w.r.t. x, treat y,z constant)")
            print(f"Fy = -∂U/∂y  (Partial derivative w.r.t. y, treat x,z constant)")
            print(f"Fz = -∂U/∂z  (Partial derivative w.r.t. z, treat x,y constant)")
            print(f"F = Fxî + Fyĵ + Fzk̂")
            dU_dx = (diff(expr,x))
            dU_dy = (diff(expr,y))
            dU_dz = (diff(expr,z))
            Fx = -(diff(expr,x))
            Fy = -(diff(expr,y))
            Fz = -(diff(expr,z))
            print(f"∂U/∂x = {dU_dx}")
            print(f"∂U/∂y = {dU_dy}")
            print(f"∂U/∂z = {dU_dz}")
            print(f"Fx = -∂U/∂x = {Fx}")
            print(f"Fy = -∂U/∂y = {Fy}")
            print(f"Fz = -∂U/∂z = {Fz}")
            print(f"F = {Fx}î + {Fy}ĵ + {Fz}k̂")
            print(f"After Putting Values \nx = {eval_x}\ny = {eval_y}\nz = {eval_z}")
            Fx = Fx.subs([(x,eval_x),(y,eval_y),(z,eval_z)])
            Fy = Fy.subs([(x,eval_x),(y,eval_y),(z,eval_z)])
            Fz = Fz.subs([(x,eval_x),(y,eval_y),(z,eval_z)])
            
            print(f"F = {Fx}î + {Fy}ĵ + {Fz}k̂")
        else:
            print("Force From Potential Energy\n")
            print("📋 Given")
            print(f"U = {expr}\n")
            print("📐Formula")
            print(f"Fx = -∂U/∂x  (Partial derivative w.r.t. x, treat y,z constant)")
            print(f"Fy = -∂U/∂y  (Partial derivative w.r.t. y, treat x,z constant)")
            print(f"Fz = -∂U/∂z  (Partial derivative w.r.t. z, treat x,y constant)")
            print(f"F = Fxî + Fyĵ + Fzk̂")
            dU_dx = (diff(expr,x))
            dU_dy = (diff(expr,y))
            dU_dz = (diff(expr,z))
            Fx = -(diff(expr,x))
            Fy = -(diff(expr,y))
            Fz = -(diff(expr,z))
            print(f"∂U/∂x = {dU_dx}")
            print(f"∂U/∂y = {dU_dy}")
            print(f"∂U/∂z = {dU_dz}")
            print(f"Fx = -∂U/∂x = {Fx}")
            print(f"Fy = -∂U/∂y = {Fy}")
            print(f"Fz = -∂U/∂z = {Fz}")
            print(f"F = {Fx}î + {Fy}ĵ + {Fz}k̂")
        return {"Fx": Fx, "Fy": Fy, "Fz": Fz}
            
    @staticmethod
    def Equlibrium_points(U_expr,var):
        print("\n" + "="*70)
        print("⚖️ FINDING EQUILIBRIUM POINTS (dU/dx = 0)")
        print("="*70)
        print("\n📋 GIVEN:")
        print(f"U({var}) = {U_expr}")
        print("\n📐 FORMULA:")
        print(f"Equlibrium points : F = -dU/d{var} = 0")
        print(f"dU/d{var} = 0")
        var = symbols(f"{var}")
        U =diff(U_expr,var)
        F = -diff(U_expr,var)
        print(f"\n📝 STEP 1 — DIFFERENTIATE:")
        print(f"dU/d{var} = {U}")
        print(f"F = -dU/d{var} = {F}")
        eq = Eq(U,0)
        print(f"\n📝 STEP 2 — CREATE EQUATION:")
        print(f"{eq}")
        print(f"\n📝 STEP 3 — SOLVE:")
        solution  = solve(eq,var)
        if not solution:
            print("No Equilibrium Points Present")
        else:
            print(f"Equlibrium Points : {solution}")
            print(f"\n📝 STEP 4 — CHECK STABILITY:")
            stab = diff(U_expr,var,2)
            print(f"d²U/d{var}² = {stab}")
            for pt in solution:
                stab_val = stab.subs(var,pt)
                if(stab_val > 0):
                    stability = "Stable :- Minimum PE"
                elif(stab_val < 0):
                    stability="Unstable :- Maximum PE"
                else:
                    stability="Neutral :- Inflection Point"
                U_at_pt = U_expr.subs(var,pt)
                print(f"At {var} = {pt} :")
                print(f"U = {U_at_pt}")
                print(f"d²U/d{var}² = {stab_val}")
                print(f"Stability = {stability}")
        print("="*70 + "\n")
        return solution
        
    Potential_Energy_due_to_Gravity = Formula(
        Eq(U,m*g*h),
        {"U" : U , "m" : m , "g" : g , "h" : h},
        {"U" : "J" , "m" : "kg" , "g" : "m/s²" , "h" : "m"} # <--- Standardized to kg
    )
    Potential_Energy_due_to_Spring = Formula(
        Eq(U,0.5*k*x**2),
        {"U" : U , "k" : k , "x" : x},
        {"U" : "J" , "k" : "N/m" , "x" : "m"}
    )
    Mechanical_Energy_Conservation = Formula(
        Eq(Ef + Uf , Ei + Ui),
        {"Ef" : Ef , "Ei" : Ei , "Uf" : Uf , "Ui" : Ui},
        {"Ef" : "J" , "Ei" : "J" , "Uf" : "J" , "Ui" : "J"}
    )
    
    @staticmethod
    def Power_from_Work(W_expr,eval = None):
        t=symbols("t")
        print("\n📋Given")
        print(f"W({t}) = {W_expr}")
        print("\n📐 FORMULA:")
        print("p = dW/dt")
        print(f"\n📝DIFFERENTIATE:")
        P_expr = diff(W_expr,t)
        print(f"p(t) = {P_expr}")
        if eval is not None:
            print(f"\n📝SUBSTITUTION:")
            print(f"At t = {eval}")
            result = P_expr.subs(t,eval)
            print(f"p(t) at t = {eval}")
            print(f"p = {P_expr} = {result}")
            return result
        return P_expr
            
    @staticmethod
    def Work_from_Power(P_expr,t1,t2):
        t = symbols("t")
        print("\n📋Given")
        print(f"p(t) = {P_expr}")
        print(f"t1 = {t1}")
        print(f"t2 = {t2}")
        print("\n📐 FORMULA:")
        print("W = ∫[t1→t2]Pdt")
        print(f"\n📝INTEGRATION:")
        W_expr = integrate(P_expr,t)
        print(f"W(t) = ∫[{t1}→{t2}] {P_expr} dt = {W_expr} + C")
        print(f"W = [{W_expr}]{t1}→{t2}")
        W_eval = integrate(P_expr,(t,t1,t2))
        print(f"W = [{W_expr.subs(t,t2)}] - [{W_expr.subs(t,t1)}] = {W_eval}")
        return W_eval
        
    @staticmethod
    def Power_from_Force_and_velocity(F_vec , V_vec , theta = None):
        
        if theta is not None:
            mag_F = Vector.magnitude(F_vec)
            mag_v = Vector.magnitude(V_vec)
            print("\n📋Given")
            print(f"|F| = {mag_F}")
            print(f"|v| = {mag_v}")
            print(f"θ (in rad) = {theta}") # <--- Added (in rad)
            print("\n📐 Formula")
            print("p = |F|*|v|*cos(θ)")
            print(f"p = {mag_F} * {mag_v} * {sp.cos(theta)}") # <--- Removed * sp.pi/180
            res = mag_F*mag_v*sp.cos(theta) # <--- Removed * sp.pi/180
            print(f"p = {res} ")
        else:
            print("\n📋Given")
            print(f"F = {F_vec}")
            print(f"v = {V_vec}")
            print("\n📐 Formula")
            print("p = F.v")
            print(f"p = {F_vec} . {V_vec}")
            res = F_vec.dot(V_vec)
            print(f"p = {res}")
        return res
            
    Power = Formula(
        Eq(P , F * v * sp.cos(theta)), # <--- Removed * sp.pi/180
        {"P" : P , "F" : F , "v" : v , "theta" : theta},
        {"P" : "W" , "F" : "N" , "v" : "m/s" , "theta" : "rad"} # <--- Changed to rad
    )
    
    @staticmethod
    def smart_solve(known, find):
        """
        Enhanced Smart Solver for Work, Power & Energy.
        Auto-chains ALL WPE formulas.
        """
        W, F, s, theta, m, g, h, k, xf, xi, v, E, p, Ef, Ei, U, x, Uf, Ui, P, t = symbols(
            "W F s theta m g h k xf xi v E p Ef Ei U x Uf Ui P t"
        )

        formulas = {
            # ── Work Done ────────────────────────────────────────────────────
            "work_constant_force"       : Eq(W, F * s * sp.cos(theta)), # <--- Removed * sp.pi/180
            "work_gravity"              : Eq(W, m * g * h),
            "work_friction"             : Eq(W, -(F * s)),
            "work_spring_force"         : Eq(W, -(sp.Rational(1, 2) * k * (xf**2 - xi**2))),

            # ── Kinetic Energy ───────────────────────────────────────────────
            "kinetic_energy"            : Eq(E, sp.Rational(1, 2) * m * v**2),
            "momentum_energy_relation"  : Eq(p, (2 * m * E)**sp.Rational(1, 2)),

            # ── Work-Energy Theorem ──────────────────────────────────────────
            "work_energy_theorem"       : Eq(W, Ef - Ei),

            # ── Potential Energy ─────────────────────────────────────────────
            "potential_energy_gravity"  : Eq(U, m * g * h),
            "potential_energy_spring"   : Eq(U, sp.Rational(1, 2) * k * x**2),

            # ── Mechanical Energy Conservation ───────────────────────────────
            "mechanical_energy_cons"    : Eq(Ef + Uf, Ei + Ui),

            # ── Power ────────────────────────────────────────────────────────
            "power_force_velocity"      : Eq(P, F * v * sp.cos(theta)), # <--- Removed * sp.pi/180

            # ── Derived / Chaining Helpers ───────────────────────────────────
            "ke_from_work"              : Eq(Ef, Ei + W),          # rearranged WET
            "total_mech_energy_initial" : Eq(Ei + Ui, Ef + Uf),   # conservation mirror
            "power_work_time"           : Eq(P, W / t),            # P = W/t (avg power)
            "work_from_power_time"      : Eq(W, P * t),            # W = P*t
            "spring_pe_from_compression": Eq(U, sp.Rational(1, 2) * k * x**2),  # alias for spring
            "ke_from_momentum"          : Eq(E, p**2 / (2 * m)),   # E = p²/2m (rearranged)
        }

        units = {
            "W"     : "J",
            "F"     : "N",
            "s"     : "m",
            "theta" : "rad", # <--- Changed to rad
            "m"     : "kg",  # <--- Standardized to kg
            "g"     : "m/s²",
            "h"     : "m",
            "k"     : "N/m",
            "xf"    : "m",
            "xi"    : "m",
            "x"     : "m",
            "v"     : "m/s",
            "E"     : "J",
            "p"     : "kgm/s", # <--- Standardized to kg
            "Ef"    : "J",
            "Ei"    : "J",
            "U"     : "J",
            "Uf"    : "J",
            "Ui"    : "J",
            "P"     : "W",
            "t"     : "s",
        }

        return SmartSolver.solve(formulas, known, find, units)