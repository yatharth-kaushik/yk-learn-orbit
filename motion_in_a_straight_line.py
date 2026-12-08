import sympy as sp
from sympy import symbols, Eq
from core import Formula, SmartSolver, Calculus, Vector


# ══════════════════════════════════════════════════════════════════════════════
#                     CH-1  MOTION IN A STRAIGHT LINE
# ══════════════════════════════════════════════════════════════════════════════

class motion_in_st_line:

    # ── Symbol declarations ────────────────────────────────────────────────
    (x1, x2, v, u, a, t, t1, t2, s, sn,
     v_avg, v_inst, a_avg, a_inst,
     g, h, td, ta, tfg, tfh,
     n, hmax, vgh, ta_air, td_air, a_air) = symbols(
        "x1 x2 v u a t t1 t2 s sn "
        "v_avg v_inst a_avg a_inst "
        "g h td ta tfg tfh "
        "n hmax vgh ta_air td_air a_air"
    )

    # ══════════════════════════════════════════════════════════════════════
    #  FORMULA OBJECTS
    # ══════════════════════════════════════════════════════════════════════

    # ── Core Kinematics ────────────────────────────────────────────────────
    Displacement = Formula(
        Eq(s, x2 - x1),
        {"s":s, "x2":x2, "x1":x1},
        {"s":"m", "x2":"m", "x1":"m"}
    )

    Velocity = Formula(
        Eq(v, s/t),
        {"v":v, "s":s, "t":t},
        {"v":"m/s", "s":"m", "t":"s"}
    )

    Acceleration = Formula(
        Eq(a, (v - u) / (t2 - t1)),
        {"a":a, "v":v, "u":u, "t1":t1, "t2":t2},
        {"a":"m/s²", "v":"m/s", "u":"m/s", "t1":"s", "t2":"s"}
    )

    Average_Velocity = Formula(
        Eq(v_avg, s / (t2 - t1)),
        {"v_avg":v_avg, "s":s, "t1":t1, "t2":t2},
        {"v_avg":"m/s", "s":"m", "t1":"s", "t2":"s"}
    )

    Average_Acceleration = Formula(
        Eq(a_avg, (v - u) / (t2 - t1)),
        {"a_avg":a_avg, "v":v, "u":u, "t1":t1, "t2":t2},
        {"a_avg":"m/s²", "v":"m/s", "u":"m/s", "t1":"s", "t2":"s"}
    )

    # ── Equations of Motion ────────────────────────────────────────────────
    First_Eqn_Motion = Formula(
        Eq(v, u + a*t),
        {"v":v, "u":u, "a":a, "t":t},
        {"v":"m/s", "u":"m/s", "a":"m/s²", "t":"s"}
    )

    Second_Eqn_Motion = Formula(
        Eq(s, u*t + sp.Rational(1, 2)*a*t**2),
        {"s":s, "u":u, "a":a, "t":t},
        {"s":"m", "u":"m/s", "a":"m/s²", "t":"s"}
    )

    Third_Eqn_Motion = Formula(
        Eq(v**2, u**2 + 2*a*s),
        {"v":v, "u":u, "a":a, "s":s},
        {"v":"m/s", "u":"m/s", "a":"m/s²", "s":"m"}
    )

    Displacement_in_Nth_Second = Formula(
        Eq(sn, u + sp.Rational(1, 2)*a*(2*n - 1)),
        {"sn":sn, "u":u, "a":a, "n":n},
        {"sn":"m", "u":"m/s", "a":"m/s²", "n":""}
    )

    # ── Vertical Motion ────────────────────────────────────────────────────
    Max_Height = Formula(
        Eq(hmax, u**2 / (2*g)),
        {"hmax":hmax, "u":u, "g":g},
        {"hmax":"m", "u":"m/s", "g":"m/s²"}
    )

    Time_of_Flight_Ground = Formula(
        Eq(tfg, 2*u / g),
        {"tfg":tfg, "u":u, "g":g},
        {"tfg":"s", "u":"m/s", "g":"m/s²"}
    )

    Time_of_Ascent = Formula(
        Eq(ta, u / g),
        {"ta":ta, "u":u, "g":g},
        {"ta":"s", "u":"m/s", "g":"m/s²"}
    )

    Time_of_Descent = Formula(
        Eq(td, u / g),
        {"td":td, "u":u, "g":g},
        {"td":"s", "u":"m/s", "g":"m/s²"}
    )

    Time_of_Ascent_Air = Formula(
        Eq(ta_air, u / (a_air + g)),
        {"ta_air":ta_air, "u":u, "a_air":a_air, "g":g},
        {"ta_air":"s", "u":"m/s", "a_air":"m/s²", "g":"m/s²"}
    )

    Time_of_Descent_Air = Formula(
        Eq(td_air, u / (g - a_air)),
        {"td_air":td_air, "u":u, "a_air":a_air, "g":g},
        {"td_air":"s", "u":"m/s", "a_air":"m/s²", "g":"m/s²"}
    )

    Time_of_Flight_Height = Formula(
        Eq(tfh, sp.sqrt(2*h / g)),
        {"tfh":tfh, "h":h, "g":g},
        {"tfh":"s", "h":"m", "g":"m/s²"}
    )

    Velocity_Reaching_Ground = Formula(
        Eq(vgh, sp.sqrt(2*g*h)),
        {"vgh":vgh, "h":h, "g":g},
        {"vgh":"m/s", "h":"m", "g":"m/s²"}
    )

    # ══════════════════════════════════════════════════════════════════════
    #  SMART SOLVER
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def smart_solve(known, find):
        """
        Enhanced Smart Solver for 1D motion.
        Auto-chains ALL kinematic and vertical motion formulas.
        """
        x1,x2,v,u,a,t,t1,t2,s,sn,v_avg,a_avg,g,h,td,ta,tfg,tfh,n,hmax,vgh,ta_air,td_air,a_air = symbols(
            "x1 x2 v u a t t1 t2 s sn v_avg a_avg g h td ta tfg tfh n hmax vgh ta_air td_air a_air"
        )

        formulas = {
            # ── Basic Kinematics ──────────────────────────────────────────
            "displacement"         : Eq(s, x2 - x1),
            "velocity_basic"       : Eq(v, s / t),
            "acceleration_basic"   : Eq(a, (v - u) / (t2 - t1)),
            "average_velocity"     : Eq(v_avg, s / (t2 - t1)),
            "average_acceleration" : Eq(a_avg, (v - u) / (t2 - t1)),
            # ── Equations of Motion ───────────────────────────────────────
            "first_eom"            : Eq(v, u + a*t),
            "second_eom"           : Eq(s, u*t + sp.Rational(1,2)*a*t**2),
            "third_eom"            : Eq(v**2, u**2 + 2*a*s),
            "nth_second"           : Eq(sn, u + sp.Rational(1,2)*a*(2*n - 1)),
            # ── Vertical Motion ───────────────────────────────────────────
            "max_height"           : Eq(hmax, u**2 / (2*g)),
            "time_ascent"          : Eq(ta, u / g),
            "time_descent"         : Eq(td, u / g),
            "time_flight_ground"   : Eq(tfg, 2*u / g),
            "time_fall_height"     : Eq(tfh, sp.sqrt(2*h / g)),
            "velocity_ground"      : Eq(vgh, sp.sqrt(2*g*h)),
            # ── With Air Resistance ───────────────────────────────────────
            "time_ascent_air"      : Eq(ta_air, u / (a_air + g)),
            "time_descent_air"     : Eq(td_air, u / (g - a_air)),
            # ── Derived Helpers ───────────────────────────────────────────
            "tfg_from_ta"          : Eq(tfg, 2*ta),
            "ta_from_tfg"          : Eq(ta, tfg / 2),
            "td_equals_ta"         : Eq(td, ta),
        }

        units = {
            "x1":"m","x2":"m","v":"m/s","u":"m/s","a":"m/s²","t":"s",
            "t1":"s","t2":"s","s":"m","sn":"m","v_avg":"m/s","a_avg":"m/s²",
            "g":"m/s²","h":"m","td":"s","ta":"s","tfg":"s","tfh":"s",
            "hmax":"m","vgh":"m/s","ta_air":"s","td_air":"s","a_air":"m/s²","n":""
        }

        return SmartSolver.solve(formulas, known, find, units)

    # ══════════════════════════════════════════════════════════════════════
    #  CALCULUS HELPERS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def v_from_x(x_expr, at_t=None):
        """v(t) = dx/dt"""
        result = Calculus.velocity_from_position(x_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def a_from_v(v_expr, at_t=None):
        """a(t) = dv/dt"""
        result = Calculus.acceleration_from_velocity(v_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def a_from_x(x_expr, at_t=None):
        """a(t) = d²x/dt²"""
        result = Calculus.acceleration_from_position(x_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def x_from_v(v_expr, x0=0, at_t=None):
        """x(t) = ∫ v(t) dt + x0 (position function from velocity with x(0)=x0)"""
        anti = Calculus.integrate_indefinite(v_expr)
        c_val = x0 - anti.subs(Calculus.t, 0)
        result = anti + c_val
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def v_from_a(a_expr, v0=0, at_t=None):
        """v(t) = ∫ a(t) dt + v0 (velocity function from acceleration with v(0)=v0)"""
        anti = Calculus.integrate_indefinite(a_expr)
        c_val = v0 - anti.subs(Calculus.t, 0)
        result = anti + c_val
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def s_from_v(v_expr, t1, t2):
        """s = ∫[t1→t2] v(t) dt"""
        return Calculus.displacement_from_velocity(v_expr, t1, t2)

    @staticmethod
    def delta_v_from_a(a_expr, t1, t2):
        """Δv = ∫[t1→t2] a(t) dt"""
        return Calculus.velocity_from_acceleration(a_expr, t1, t2)

    # ══════════════════════════════════════════════════════════════════════
    #  VECTOR HELPERS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def velocity_vector(v_val):
        vec = Vector(v_val, 0, 0)
        print(f"  v = {vec}")
        return vec

    @staticmethod
    def displacement_vector(s_val):
        vec = Vector(s_val, 0, 0)
        print(f"  s = {vec}")
        return vec
    
