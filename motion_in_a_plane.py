import sympy as sp
from sympy import symbols, Eq, diff, integrate
from core import Formula, SmartSolver, Calculus, Vector


# ══════════════════════════════════════════════════════════════════════════════
#                     CH-2  MOTION IN A PLANE
# ══════════════════════════════════════════════════════════════════════════════

class motion_in_a_plane:

    # ── Symbol declarations ────────────────────────────────────────────────
    (u, ux, uy, v, vx, vy, g, angle_theta,
     ta, td, t, tp, hp, rp, ke, rx, ry, r, m,
     vr, vboat, tcross, dapp, drift, time,
     va, vb, vab, vba,
     angle_alpha, tf_incline, hip, rip) = symbols(
        "u ux uy v vx vy g angle_theta "
        "ta td t tp hp rp ke rx ry r m "
        "vr vboat tcross dapp drift time "
        "va vb vab vba "
        "angle_alpha tf_incline hip rip"
    )

    # ══════════════════════════════════════════════════════════════════════
    #  FORMULA OBJECTS
    # ══════════════════════════════════════════════════════════════════════

    # ── Components ─────────────────────────────────────────────────────────
    Initial_Velocity_x = Formula(
        Eq(ux, u*sp.cos(angle_theta)),
        {"u":u, "ux":ux, "angle_theta":angle_theta},
        {"u":"m/s", "ux":"m/s", "angle_theta":"rad"}
    )

    Initial_Velocity_y = Formula(
        Eq(uy, u*sp.sin(angle_theta)),
        {"u":u, "uy":uy, "angle_theta":angle_theta},
        {"u":"m/s", "uy":"m/s", "angle_theta":"rad"}
    )

    Final_Velocity_x = Formula(
        Eq(vx, u*sp.cos(angle_theta)),
        {"u":u, "angle_theta":angle_theta, "vx":vx},
        {"u":"m/s", "angle_theta":"rad", "vx":"m/s"}
    )

    Final_Velocity_y = Formula(
        Eq(vy, u*sp.sin(angle_theta) - g*time),
        {"u":u, "angle_theta":angle_theta, "vy":vy, "g":g, "time":time},
        {"u":"m/s", "angle_theta":"rad", "vy":"m/s", "g":"m/s²", "time":"s"}
    )

    Final_Velocity = Formula(
        Eq(v, sp.sqrt(
            (u*sp.cos(angle_theta))**2 +
            (u*sp.sin(angle_theta) - g*time)**2
        )),
        {"u":u, "angle_theta":angle_theta, "v":v, "g":g, "time":time},
        {"u":"m/s", "angle_theta":"rad", "v":"m/s", "g":"m/s²", "time":"s"}
    )

    # ── G2G Flight ─────────────────────────────────────────────────────────
    Time_of_Ascent_G2G = Formula(
        Eq(ta, u*sp.sin(angle_theta) / g),
        {"u":u, "g":g, "angle_theta":angle_theta, "ta":ta},
        {"u":"m/s", "g":"m/s²", "angle_theta":"rad", "ta":"s"}
    )

    Time_of_Descent_G2G = Formula(
        Eq(td, u*sp.sin(angle_theta) / g),
        {"u":u, "g":g, "angle_theta":angle_theta, "td":td},
        {"u":"m/s", "g":"m/s²", "angle_theta":"rad", "td":"s"}
    )

    Time_of_Flight_G2G = Formula(
        Eq(tp, 2*u*sp.sin(angle_theta) / g),
        {"u":u, "angle_theta":angle_theta, "g":g, "tp":tp},
        {"tp":"s", "u":"m/s", "angle_theta":"rad", "g":"m/s²"}
    )

    Hmax_G2G = Formula(
        Eq(hp, (u**2)*(sp.sin(angle_theta)**2) / (2*g)),
        {"u":u, "angle_theta":angle_theta, "g":g, "hp":hp},
        {"hp":"m", "u":"m/s", "angle_theta":"rad", "g":"m/s²"}
    )

    Range_G2G = Formula(
        Eq(rp, (u**2)*sp.sin(2*angle_theta) / g),
        {"u":u, "angle_theta":angle_theta, "g":g, "rp":rp},
        {"rp":"m", "u":"m/s", "angle_theta":"rad", "g":"m/s²"}
    )

    Kinetic_Energy_G2G = Formula(
        Eq(ke, sp.Rational(1,2)*m*u**2*sp.cos(angle_theta)**2),
        {"u":u, "m":m, "angle_theta":angle_theta, "ke":ke},
        {"u":"m/s", "m":"kg", "angle_theta":"rad", "ke":"J"}
    )

    # ── Position ───────────────────────────────────────────────────────────
    Position_Vector_x = Formula(
        Eq(rx, u*sp.cos(angle_theta)*time),
        {"rx":rx, "u":u, "angle_theta":angle_theta, "time":time},
        {"rx":"m", "u":"m/s", "angle_theta":"rad", "time":"s"}
    )

    Position_Vector_y = Formula(
        Eq(ry, u*sp.sin(angle_theta)*time - sp.Rational(1,2)*g*time**2),
        {"ry":ry, "u":u, "angle_theta":angle_theta, "time":time, "g":g},
        {"ry":"m", "u":"m/s", "angle_theta":"rad", "time":"s", "g":"m/s²"}
    )

    Position_Vector = Formula(
        Eq(r, sp.sqrt(
            (u*sp.cos(angle_theta)*time)**2 +
            (u*sp.sin(angle_theta)*time - sp.Rational(1,2)*g*time**2)**2
        )),
        {"r":r, "u":u, "angle_theta":angle_theta, "time":time, "g":g},
        {"r":"m", "u":"m/s", "angle_theta":"rad", "time":"s", "g":"m/s²"}
    )

    # ── River Boat ─────────────────────────────────────────────────────────
    Time_to_Cross_River = Formula(
        Eq(tcross, dapp / (vboat*sp.cos(angle_theta))),
        {"tcross":tcross, "dapp":dapp, "vboat":vboat, "angle_theta":angle_theta},
        {"tcross":"s", "dapp":"m", "vboat":"m/s", "angle_theta":"rad"}
    )

    Drift_While_Crossing = Formula(
        Eq(drift, vr*dapp / vboat),
        {"drift":drift, "vr":vr, "dapp":dapp, "vboat":vboat},
        {"drift":"m", "vr":"m/s", "dapp":"m", "vboat":"m/s"}
    )

    # ══════════════════════════════════════════════════════════════════════
    #  SMART SOLVERS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def smart_solve(known, find):
        """
        Enhanced Smart Solver for 2D projectile and plane motion.
        """
        u,ux,uy,vx,vy,v,g,angle_theta,ta,td,tp,hp,rp,rx,ry,r,m,ke,time,angle_alpha,tf_incline,hip,rip = symbols(
            "u ux uy vx vy v g angle_theta ta td tp hp rp rx ry r m ke time angle_alpha tf_incline hip rip"
        )

        formulas = {
            # ── Components ────────────────────────────────────────────────
            "ux_component"       : Eq(ux, u * sp.cos(angle_theta)),
            "uy_component"       : Eq(uy, u * sp.sin(angle_theta)),
            "vx_constant"        : Eq(vx, u * sp.cos(angle_theta)),
            "vy_at_time"         : Eq(vy, u*sp.sin(angle_theta) - g*time),
            # ── Speed & Position ──────────────────────────────────────────
            "speed_components"   : Eq(v, sp.sqrt(vx**2 + vy**2)),
            "speed_formula"      : Eq(v, sp.sqrt(
                (u*sp.cos(angle_theta))**2 +
                (u*sp.sin(angle_theta) - g*time)**2
            )),
            "rx_at_time"         : Eq(rx, u*sp.cos(angle_theta)*time),
            "ry_at_time"         : Eq(ry, u*sp.sin(angle_theta)*time - sp.Rational(1,2)*g*time**2),
            "position_magnitude" : Eq(r, sp.sqrt(rx**2 + ry**2)),
            # ── G2G Flight ────────────────────────────────────────────────
            "time_ascent"        : Eq(ta, u*sp.sin(angle_theta) / g),
            "time_descent"       : Eq(td, u*sp.sin(angle_theta) / g),
            "time_of_flight"     : Eq(tp, 2*u*sp.sin(angle_theta) / g),
            "tp_from_ta"         : Eq(tp, 2*ta),
            "ta_from_tp"         : Eq(ta, tp / 2),
            "td_equals_ta"       : Eq(td, ta),
            "max_height"         : Eq(hp, u**2 * sp.sin(angle_theta)**2 / (2*g)),
            "range"              : Eq(rp, u**2 * sp.sin(2*angle_theta) / g),
            "ke_highest"         : Eq(ke, sp.Rational(1,2)*m*u**2*sp.cos(angle_theta)**2),
            "ke_from_vx"         : Eq(ke, sp.Rational(1,2)*m*vx**2),
            # ── Inclined Projectile ───────────────────────────────────────
            "time_flight_incline": Eq(tf_incline, 2*u*sp.sin(angle_alpha) / g),
            "range_incline"      : Eq(rip, 2*u**2*sp.sin(angle_alpha)*sp.cos(angle_alpha) / g),
            "height_incline"     : Eq(hip, u**2*sp.sin(angle_alpha)**2 / (2*g)),
            # ── Component Relation ────────────────────────────────────────
            "u_from_components"  : Eq(u, sp.sqrt(ux**2 + uy**2)),
        }

        units = {
            "u":"m/s","ux":"m/s","uy":"m/s","vx":"m/s","vy":"m/s","v":"m/s",
            "g":"m/s²","angle_theta":"rad","tp":"s","hp":"m","rp":"m",
            "rx":"m","ry":"m","r":"m","m":"kg","ke":"J","time":"s",
            "ta":"s","td":"s","angle_alpha":"rad",
            "tf_incline":"s","hip":"m","rip":"m"
        }

        return SmartSolver.solve(formulas, known, find, units)

    @staticmethod
    def river_boat_solve(known, find):
        """Smart Solver for river-boat problems."""
        vr, vboat, dapp, angle_theta, tcross, drift = symbols(
            "vr vboat dapp angle_theta tcross drift"
        )

        formulas = {
            "angle_shortest_path" : Eq(angle_theta, sp.asin(vr / vboat)),
            "time_perpendicular"  : Eq(tcross, dapp / vboat),
            "time_with_angle"     : Eq(tcross, dapp / (vboat*sp.cos(angle_theta))),
            "drift_formula"       : Eq(drift, vr*dapp / vboat),
            "drift_from_time"     : Eq(drift, vr*tcross),
        }

        units = {
            "vr":"m/s","vboat":"m/s","dapp":"m",
            "angle_theta":"rad","tcross":"s","drift":"m"
        }

        return SmartSolver.solve(formulas, known, find, units)

    @staticmethod
    def relative_motion_solve(known, find):
        """Smart Solver for relative velocity problems."""
        va, vb, vab, vba = symbols("va vb vab vba")

        formulas = {
            "relative_a_wrt_b" : Eq(vab, va - vb),
            "relative_b_wrt_a" : Eq(vba, vb - va),
            "va_from_vab"      : Eq(va, vab + vb),
            "vb_from_vab"      : Eq(vb, va - vab),
        }

        units = {"va":"m/s","vb":"m/s","vab":"m/s","vba":"m/s"}

        return SmartSolver.solve(formulas, known, find, units)

    # ══════════════════════════════════════════════════════════════════════
    #  CALCULUS HELPERS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def vx_from_rx(rx_expr, at_t=None):
        result = Calculus.velocity_from_position(rx_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def vy_from_ry(ry_expr, at_t=None):
        result = Calculus.velocity_from_position(ry_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def ax_from_vx(vx_expr, at_t=None):
        result = Calculus.acceleration_from_velocity(vx_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def ay_from_vy(vy_expr, at_t=None):
        result = Calculus.acceleration_from_velocity(vy_expr)
        if at_t is not None:
            result = Calculus.evaluate_at(result, at_t)
        return result

    @staticmethod
    def rx_from_vx(vx_expr, t1, t2):
        return Calculus.displacement_from_velocity(vx_expr, t1, t2)

    @staticmethod
    def ry_from_vy(vy_expr, t1, t2):
        return Calculus.displacement_from_velocity(vy_expr, t1, t2)

    @staticmethod
    def trajectory_vector_calculus(rx_expr, ry_expr):
        t_sym   = symbols('t')
        vx_expr = diff(rx_expr, t_sym)
        vy_expr = diff(ry_expr, t_sym)
        ax_expr = diff(vx_expr, t_sym)
        ay_expr = diff(vy_expr, t_sym)
        r_vec   = Vector(rx_expr, ry_expr, 0)
        v_vec   = Vector(vx_expr, vy_expr, 0)
        a_vec   = Vector(ax_expr, ay_expr, 0)
        print(f"  r(t) = {r_vec}")
        print(f"  v(t) = dr/dt  =  {v_vec}")
        print(f"  a(t) = dv/dt  =  {a_vec}")
        return v_vec, a_vec

    # ══════════════════════════════════════════════════════════════════════
    #  VECTOR HELPERS
    # ══════════════════════════════════════════════════════════════════════

    @staticmethod
    def velocity_vector(vx_val, vy_val):
        vec = Vector(vx_val, vy_val, 0)
        print(f"  v = {vec}")
        return vec

    @staticmethod
    def position_vector(rx_val, ry_val):
        vec = Vector(rx_val, ry_val, 0)
        print(f"  r = {vec}")
        return vec

    @staticmethod
    def acceleration_vector(ax_val, ay_val):
        vec = Vector(ax_val, ay_val, 0)
        print(f"  a = {vec}")
        return vec

    @staticmethod
    def initial_velocity_vector(u_val, theta_rad):
        ux = float(sp.N(u_val * sp.cos(theta_rad), 4))
        uy = float(sp.N(u_val * sp.sin(theta_rad), 4))
        vec = Vector(ux, uy, 0)
        print(f"  u (u={u_val}, θ={theta_rad} rad)  =  {vec}")
        return vec

    @staticmethod
    def velocity_vector_at_time(u_val, theta_rad, g_val, t_val):
        ux = float(sp.N(u_val * sp.cos(theta_rad), 4))
        uy = float(sp.N(u_val * sp.sin(theta_rad), 4))
        vy = uy - g_val * t_val
        vec = Vector(ux, vy, 0)
        print(f"  v at t={t_val}s  =  {vec}")
        return vec

    @staticmethod
    def position_vector_at_time(u_val, theta_rad, g_val, t_val):
        rx = float(sp.N(u_val * sp.cos(theta_rad) * t_val, 4))
        ry = float(sp.N(u_val * sp.sin(theta_rad) * t_val
                        - 0.5*g_val*t_val**2, 4))
        vec = Vector(rx, ry, 0)
        print(f"  r at t={t_val}s  =  {vec}")
        return vec

    @staticmethod
    def relative_velocity_vector(Va, Vb):
        result = Va - Vb
        print(f"  V_AB = Va - Vb = {result}")
        return result

    @staticmethod
    def angular_momentum_vector(r_vec, p_vec):
        result = r_vec.cross(p_vec)
        print(f"  L = r × p = {result}")
        return result