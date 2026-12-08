import sympy as sp
from sympy import symbols , Eq
from core import Formula, SmartSolver, Calculus

class circular_motion:
    omega,omega_avg,omega_f,omega_i,theta,theta_f,theta_i,t,tf,ti,rpm,rps,alpha_avg,vt,r,at,alpha,ac,theta_nth,n,m,g,l,T,ɵ,Fc,N,Fs,us,L,vmax,vmin,omega_max,omega_min,u,v,R=symbols("omega omega_avg omega_f omega_i theta theta_f theta_i t tf ti rpm rps alpha_avg vt r at alpha ac theta_nth n m g l T ɵ Fc N Fs us L vmax vmin omega_max omega_min u v R")
    
    Angular_Frequency = Formula(
        Eq(omega,2*sp.pi/t),
        {"omega" : omega , "t" : t},
        {"omega" : "rad/s" , "t" : "s"}
    )
    Average_Angular_Frequency = Formula(
        Eq(omega_avg,(theta_f-theta_i)/(tf-ti)),
        {"omega_avg" : omega_avg , "theta_f" : theta_f , "theta_i" : theta_i , "tf" : tf , "ti" : ti},
        {"omega_avg" : "rad/s" , "theta_f" : "rad" , "theta_i" : "rad" , "tf" : "s" , "ti" : "s"},
    )
    Average_Angular_Acceleration = Formula(
        Eq(alpha_avg,(omega_f-omega_i)/(tf-ti)),
        {"alpha_avg" : alpha_avg , "omega_f" : omega_f , "omega_i" : omega_i , "tf" : tf , "ti" : ti},
        {"alpha_avg" : "rad/s²" , "omega_f" : "rad/s" , "omega_i" : "rad/s" , "tf" : "s" , "ti" : "s"},
    )
    @staticmethod
    def omega_from_theta(theta_expr,at_t = None):
        result = Calculus.differentiate(theta_expr)
        print(f"  ω = dθ/dt  of ({theta_expr})  =  {result}")
        if at_t is not None : result = Calculus.evaluate_at(result,at_t)
        return result
    Rotation_per_minute = Formula(
        Eq(rpm,rps*60),
        {"rpm":rpm,"rps":rps},
        {"rpm":"rev/min","rps":"rev/s"},
    )
    @staticmethod
    def alpha_from_omega(omega_expr,at_t=None):
        result = Calculus.differentiate(omega_expr)
        print(f"  α = dω/dt  of ({omega_expr})  =  {result}")
        if at_t is not None : result = Calculus.evaluate_at(result,at_t)
        return result
    @staticmethod
    def alpha_from_theta(theta_expr,at_t=None):
        result = Calculus.differentiate(theta_expr,order=2)
        print(f"  α = d²θ/dt²  of ({theta_expr})  =  {result}")
        if at_t is not None : result = Calculus.evaluate_at(result,at_t)
        return result
    
    Relation_between_vt_and_omega = Formula(
        Eq(vt,r*omega),
        {"vt" : vt , "r" : r , "omega" : omega},
        {"vt" : "m/s" , "r" : "m" , "omega" : "rad/s"}
    )
    Relation_between_at_and_alpha = Formula(
        Eq(at,r*alpha),
        {"at" : at , "r" : r , "alpha" : alpha},
        {"at" : "m/s²" , "r" : "m" , "alpha" : "rad/s²"}
    )
    Centripetal_acceleration = Formula(
        Eq(ac,vt**2/r),
        {"ac" : ac , "vt" : vt , "r" : r},
        {"ac" : "m/s²" , "vt" : "m/s" , "r" : "m"}
    )
    @ staticmethod
    def Tangential_Velocity_Vector(r_vec,omega_vec):
        result = omega_vec.cross(r_vec)
        print(f"ω x r = {result}")
        return result
    @ staticmethod
    def Angular_acceleration_Vector(alpha_vec,r_vec):
        result = alpha_vec.cross(r_vec)
        print(f"α x r = {result}")
        return result
    @staticmethod
    def Tangential_acceleration(vt_expr , at_t = None):
        result =  Calculus.differentiate(vt_expr)
        print(f"  at = dv/dt  of ({vt_expr})  =  {result}")
        if at_t is not None : result = Calculus.evaluate_at(result,at_t)
        return result
    circular_motion_first_eqn = Formula(
        Eq(omega_f,omega_i+alpha*t),
        {"omega_f" : omega_f , "omega_i" : omega_i , "alpha" : alpha , "t" : t},
        {"omega_f" : "rad/s" , "omega_i" : "rad/s" , "alpha" : "rad/s²", "t" : "s"}
    )
    circular_motion_second_eqn = Formula(
        Eq(theta,omega_i*t+0.5*alpha*t**2),
        {"theta" : theta , "omega_i" : omega_i , "alpha" : alpha , "t" : t},
        {"theta" : "rad" , "omega_i" : "rad/s" , "alpha" : "rad/s²", "t" : "s"}
    )
    circular_motion_third_eqn = Formula(
        Eq(omega_f**2,omega_i**2+2*alpha*theta),
        {"omega_f" : omega_f , "omega_i" : omega_i , "alpha" : alpha , "theta" : theta},
        {"omega_f" : "rad/s" , "omega_i" : "rad/s" , "alpha" : "rad/s²" , "theta" : "rad"}
    )
    circular_motion_fourth_eqn = Formula(
        Eq(theta_nth,omega_i+0.5*alpha*(2*n - 1)),
        {"theta_nth" : theta_nth , "omega_i" : omega_i , "alpha" : alpha , "n" : n},
        {"theta_nth" : "rad" , "omega_i" : "rad/s" , "alpha" : "rad/s²" , "n" : "s"}
    )
    Normal_pendulum = Formula(
        [Eq(T,m*g*sp.cos(ɵ) + m*vt**2/l),
        Eq(g*sp.sin(ɵ),at)],
        {"T" : T , "m" : m , "g" : g , "ɵ" : ɵ , "vt" : vt , "l" : l , "at" : at},
        {"T" : "N" , "m" : "kg" , "g" : "m/s²", "ɵ" : "rad" , "vt" : "m/s" , "l" : "m" , "at" : "m/s²"}
        )
    Force_toward_center = Formula(
        Eq(Fc,m*vt**2/r),
        {"Fc" : Fc , "m" : m , "vt" : vt , "r" : r},
        {"Fc" : "N" , "m" : "kg" , "vt" : "m/s" , "r" : "m"}
    )
    Conical_pendulum = Formula(
        [Eq(T*sp.cos(ɵ),m*g),
        Eq(T*sp.sin(ɵ),m*omega**2*l*sp.sin(ɵ)),
        Eq(t,2*sp.pi*(l*sp.cos(ɵ)/g)**0.5)],
        {"t" : t , "T" : T , "m" : m , "g" : g , "ɵ" : ɵ , "omega" : omega , "l" : l  },
        {"t" : "s" , "T" : "N" , "m" : "kg" , "g" : "m/s²" , "ɵ" : "rad" , "omega" : "rad/s" , "l" : "m" }
    )
    Bending_of_Cyclist = Formula(
        [Eq(N*sp.sin(ɵ),m*vt**2/r),
        Eq(N*sp.cos(ɵ),m*g),
        Eq(vt,(r*g*sp.tan(ɵ))**0.5)],
        {"N" : N , "m" : m , "vt" : vt , "r" : r , "g" : g , "ɵ" : ɵ},
        {"N" : "N" , "m" : "kg" , "vt" : "m/s" , "r" : "m" , "g" : "m/s²" , "ɵ" : "rad"}
    )
    Turning_of_Car_on_levelled_road = Formula(
        [Eq(N,m*g),
        Eq(Fs,m*vt**2/r),
        Eq(vt,(r*g*us)**0.5)],
        {"N" : N , "m" : m , "g" : g , "Fs" : Fs , "vt" : vt , "r" : r , "us" : us },
        {"N" : "N" , "m" : "kg" , "g" : "m/s²" , "Fs" : "N" , "vt" : "m/s" , "r" : "m" , "us" : "" }
    )
    Banking_of_Aeroplane = Formula(
        [Eq(L*sp.cos(ɵ),m*g),
        Eq(L*sp.sin(ɵ),m*vt**2/r),
        Eq(vt,(r*g*sp.tan(ɵ))**0.5)],
        {"L" : L , "m" : m , "vt" : vt , "r" : r , "g" : g , "ɵ" : ɵ},
        {"L" : "N" , "m" : "kg" , "vt" : "m/s" , "r" : "m" , "g" : "m/s²" , "ɵ" : "rad"}
    )
    Banking_of_Train = Formula(
        [Eq(N*sp.sin(ɵ),m*vt**2/r),
        Eq(N*sp.cos(ɵ),m*g),
        Eq(vt,(r*g*sp.tan(ɵ))**0.5)],
        {"N" : N , "m" : m , "vt" : vt , "r" : r , "g" : g , "ɵ" : ɵ},
        {"N" : "N" , "m" : "kg" , "vt" : "m/s" , "r" : "m" , "g" : "m/s²" , "ɵ" : "rad"}
    )
    Velocities_at_Banking_of_road = Formula(
        [Eq(vmax,((r*g*(us+sp.tan(ɵ)))/(1-(us*sp.tan(ɵ))))**0.5),
        Eq(vmin,((r*g*(-us+sp.tan(ɵ)))/(1+(us*sp.tan(ɵ))))**0.5)],
        {"vmax" : vmax , "r" : r , "g" : g , "us" : us , "ɵ" : ɵ , "vmin" : vmin},
        {"vmax" : "m/s" , "r" : "m" , "g" : "m/s²" , "us" : "" , "ɵ" : "rad" , "vmin" : "m/s"}
    )
    Bowl_Problem = Formula(
        [Eq(N*sp.cos(ɵ),m*g+Fs*sp.sin(ɵ)),
        Eq(N*sp.sin(ɵ)+Fs*sp.cos(ɵ),m*r*omega**2),
        Eq(omega_max,((g*(us+sp.tan(ɵ)))/(r*(1-us*sp.tan(ɵ))))**0.5),
        Eq(omega_min,((g*(-us+sp.tan(ɵ)))/(r*(1+us*sp.tan(ɵ))))**0.5)],
        {"N" : N , "ɵ" : ɵ , "m" : m , "g" : g , "Fs" : Fs , "omega_max" : omega_max , "omega_min" : omega_min , "r" : r , "omega" : omega , "us" : us},
        {"N" : "N" , "ɵ" : "rad" , "m" : "kg" , "g" : "m/s²" , "Fs" : "N" , "omega_max" : "rad/s" , "omega_min" : "rad/s" , "r" : "m" , "omega" : "rad/s" , "us" : ""}
    )
    Vertical_circular_motion_for_thread = Formula(
        [Eq(v,(u**2 - 2*g*l*(1-sp.cos(ɵ)))**0.5),
        Eq(sp.cos(ɵ),(2*g*l - u**2)/(2*g*l)),
        Eq(T,3*m*g*sp.cos(ɵ) + m*u**2/l - 2*m*g)],
        {"v" : v , "u" : u , "g" : g , "l" : l , "ɵ" : ɵ , "T" : T , "m" : m},
        {"v" : "m/s" , "u" : "m/s" , "g" : "m/s²" , "l" : "m" , "ɵ" : "rad" , "T" : "N" , "m" : "kg"}
    )
    Vertical_circular_motion_over_a_surface = Formula(
        [Eq(v,(u**2 - 2*g*R*(1-sp.cos(ɵ)))**0.5),
        Eq(N,3*m*g*sp.cos(ɵ) + m*u**2/R - 2*m*g)],
        {"v" : v , "u" : u , "g" : g , "R" : R , "ɵ" : ɵ , "m" : m , "N" : N},
        {"v" : "m/s" , "u" : "m/s" , "g" : "m/s²" , "R" : "m" , "ɵ" : "rad" , "m" : "kg" , "N" : "N"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Circular Motion - ALL FORMULAS FROM YOUR CODE.
        Auto-chains all formulas to solve complex problems.
        """
        
        (omega, omega_avg, omega_f, omega_i, theta, theta_f, theta_i, t, tf, ti,
        rpm, rps, alpha_avg, vt, r, at, alpha, ac, theta_nth, n,
        m, g, l, T, ɵ, Fc, N, Fs, us, L, vmax, vmin, omega_max, omega_min,
        u, v, R) = symbols(
            "omega omega_avg omega_f omega_i theta theta_f theta_i t tf ti "
            "rpm rps alpha_avg vt r at alpha ac theta_nth n "
            "m g l T ɵ Fc N Fs us L vmax vmin omega_max omega_min "
            "u v R"
        )
        
        formulas = {
            "angular_frequency"            : Eq(omega, 2*sp.pi/t),
            "avg_angular_frequency"        : Eq(omega_avg, (theta_f-theta_i)/(tf-ti)),
            "avg_angular_acceleration"     : Eq(alpha_avg, (omega_f-omega_i)/(tf-ti)),
            "rotation_per_minute"          : Eq(rpm, rps*60),
            "relation_vt_omega"            : Eq(vt, r*omega),
            "relation_at_alpha"            : Eq(at, r*alpha),
            "centripetal_acceleration"     : Eq(ac, vt**2/r),
            "centripetal_accel_omega"      : Eq(ac, omega**2*r),
            "circular_motion_first_eqn"    : Eq(omega_f, omega_i + alpha*t),
            "circular_motion_second_eqn"   : Eq(theta, omega_i*t + sp.Rational(1,2)*alpha*t**2),
            "circular_motion_third_eqn"    : Eq(omega_f**2, omega_i**2 + 2*alpha*theta),
            "circular_motion_fourth_eqn"   : Eq(theta_nth, omega_i + sp.Rational(1,2)*alpha*(2*n - 1)),
            "force_toward_center"          : Eq(Fc, m*vt**2/r),
            "force_toward_center_omega"    : Eq(Fc, m*omega**2*r),
            "force_toward_center_ac"       : Eq(Fc, m*ac),
            "pendulum_tension"             : Eq(T, m*g*sp.cos(ɵ) + m*vt**2/l),
            "pendulum_tangential"          : Eq(at, g*sp.sin(ɵ)),
            "conical_vertical"             : Eq(T*sp.cos(ɵ), m*g),
            "conical_horizontal"           : Eq(T*sp.sin(ɵ), m*omega**2*l*sp.sin(ɵ)),
            "conical_time_period"          : Eq(t, 2*sp.pi*(l*sp.cos(ɵ)/g)**sp.Rational(1,2)),
            "cyclist_horizontal"           : Eq(N*sp.sin(ɵ), m*vt**2/r),
            "cyclist_vertical"             : Eq(N*sp.cos(ɵ), m*g),
            "cyclist_ideal_speed"          : Eq(vt, (r*g*sp.tan(ɵ))**sp.Rational(1,2)),
            "car_normal"                   : Eq(N, m*g),
            "car_friction"                 : Eq(Fs, m*vt**2/r),
            "car_max_speed"                : Eq(vt, (r*g*us)**sp.Rational(1,2)),
            "plane_vertical"               : Eq(L*sp.cos(ɵ), m*g),
            "plane_horizontal"             : Eq(L*sp.sin(ɵ), m*vt**2/r),
            "plane_ideal_speed"            : Eq(vt, (r*g*sp.tan(ɵ))**sp.Rational(1,2)),
            "train_horizontal"             : Eq(N*sp.sin(ɵ), m*vt**2/r),
            "train_vertical"               : Eq(N*sp.cos(ɵ), m*g),
            "train_ideal_speed"            : Eq(vt, (r*g*sp.tan(ɵ))**sp.Rational(1,2)),
            "banking_vmax"                 : Eq(vmax, ((r*g*(us+sp.tan(ɵ)))/(1-(us*sp.tan(ɵ))))**sp.Rational(1,2)),
            "banking_vmin"                 : Eq(vmin, ((r*g*(-us+sp.tan(ɵ)))/(1+(us*sp.tan(ɵ))))**sp.Rational(1,2)),
            "bowl_vertical"                : Eq(N*sp.cos(ɵ), m*g + Fs*sp.sin(ɵ)),
            "bowl_horizontal"              : Eq(N*sp.sin(ɵ) + Fs*sp.cos(ɵ), m*r*omega**2),
            "bowl_omega_max"               : Eq(omega_max, ((g*(us+sp.tan(ɵ)))/(r*(1-us*sp.tan(ɵ))))**sp.Rational(1,2)),
            "bowl_omega_min"               : Eq(omega_min, ((g*(-us+sp.tan(ɵ)))/(r*(1+us*sp.tan(ɵ))))**sp.Rational(1,2)),
            "vcm_thread_velocity"          : Eq(v, (u**2 - 2*g*l*(1-sp.cos(ɵ)))**sp.Rational(1,2)),
            "vcm_thread_critical_cos"      : Eq(sp.cos(ɵ), (2*g*l - u**2)/(2*g*l)),
            "vcm_thread_tension"           : Eq(T, 3*m*g*sp.cos(ɵ) + m*u**2/l - 2*m*g),
            "vcm_thread_energy"            : Eq(v**2, u**2 - 2*g*l*(1-sp.cos(ɵ))),
            "vcm_surface_velocity"         : Eq(v, (u**2 - 2*g*R*(1-sp.cos(ɵ)))**sp.Rational(1,2)),
            "vcm_surface_normal"           : Eq(N, 3*m*g*sp.cos(ɵ) + m*u**2/R - 2*m*g),
            "vcm_surface_energy"           : Eq(v**2, u**2 - 2*g*R*(1-sp.cos(ɵ))),
            "period_from_omega"            : Eq(t, 2*sp.pi/omega),
            "rps_from_rpm"                 : Eq(rps, rpm/60),
            "omega_from_rpm"               : Eq(omega, rpm*2*sp.pi/60),
            "rpm_from_omega"               : Eq(rpm, omega*60/(2*sp.pi)),
            "omega_from_vt"                : Eq(omega, vt/r),
            "r_from_vt_omega"              : Eq(r, vt/omega),
            "alpha_from_at"                : Eq(alpha, at/r),
            "r_from_at_alpha"              : Eq(r, at/alpha),
            "vt_from_ac"                   : Eq(vt, sp.sqrt(ac*r)),
            "r_from_ac_vt"                 : Eq(r, vt**2/ac),
            "m_from_force"                 : Eq(m, Fc*r/vt**2),
            "g_from_pendulum"              : Eq(g, at/sp.sin(ɵ)),
            "l_from_pendulum"              : Eq(l, (T - m*g*sp.cos(ɵ))/(m*vt**2)),
            "ɵ_from_tan"                   : Eq(ɵ, sp.atan(vt**2/(r*g))),
            "us_from_car"                  : Eq(us, vt**2/(r*g)),
            "angle_from_conical"           : Eq(ɵ, sp.acos(g/(omega**2*l))),
            "speed_from_banking"           : Eq(vt, sp.sqrt(r*g*sp.tan(ɵ))),
            "critical_angle_thread"        : Eq(ɵ, sp.acos((2*g*l - u**2)/(3*g*l))),
        }
        
        units = {
            "omega":"rad/s", "omega_avg":"rad/s", "omega_f":"rad/s", "omega_i":"rad/s",
            "alpha":"rad/s²", "alpha_avg":"rad/s²",
            "theta":"rad", "theta_f":"rad", "theta_i":"rad", "ɵ":"rad",
            "theta_nth":"rad", "t":"s", "tf":"s", "ti":"s",
            "rpm":"rev/min", "rps":"rev/s", "n":"",
            "vt":"m/s", "at":"m/s²", "ac":"m/s²",
            "r":"m", "l":"m", "R":"m",
            "u":"m/s", "v":"m/s",
            "vmax":"m/s", "vmin":"m/s",
            "omega_max":"rad/s", "omega_min":"rad/s",
            "m":"kg", "g":"m/s²",
            "T":"N", "N":"N", "Fc":"N", "Fs":"N", "L":"N",
            "us":"", "uk":"",
        }
        
        return SmartSolver.solve(formulas, known, find, units)
