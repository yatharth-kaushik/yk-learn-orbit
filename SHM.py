import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector
import math
class SHM:
    omega,k,m,T,t,phi,x,f,F,A,v,a,v_max,a_max,KE,PE,TE,l,g,theta,rho_l,rho_b,geff,Temp_f,Temp_i,Lf,Li,alpha,delta_T,To,Tf,del_l,M,Y,Area,gh,gd,d,H,R,Th,Td,C,I,tau,Kr,Fs,K,PE_spring,TE_spring,KE_spring,K1,K2,l1,l2,Knew,Kp,Ks,n,m1,m2,T1,T2,mu = symbols("omega k m T t phi x f F A v a v_max a_max KE PE TE l g theta rho_l rho_b geff Temp_f Temp_i Lf Li alpha delta_T To Tf del_l M Y Area gh gd d H R Th Td C I tau Kr Fs K PE_spring TE_spring KE_spring K1 K2 l1 l2 Knew Kp Ks n m1 m2 T1 T2 mu")
    Angular_Frequency = Formula(
        [Eq(omega , sp.sqrt(k/m)) , Eq(omega , 2*sp.pi/T) , Eq(T , 1/f) , Eq(omega , 2*sp.pi*f)],
        {"omega" : omega , "k" : k , "m" : m , "T" : T , "f" : f},
        {"omega" : "rad/s" , "k" : "N/m" , "m" : "kg" , "T" : "s" , "f" : "s⁻¹"}
    )
    Simplest_Case_of_SHM = Formula(
        Eq(F , k*x),
        {"F" : F , "k" : k , "x" : x},
        {"F" : "N" , "k" : "N/m" , "x" : "m"}
    )
    Position_of_Particle_in_SHM = Formula(
        Eq(x , A * sp.sin(omega*t + phi)),
        {"x" : x , "A" : A , "omega" : omega , "t" : t , "phi" : phi},
        {"x" : "m" , "A" : "m" , "omega" : "rad/s" , "t" : "s" , "phi" : "rad"}
    )
    Velocity_of_Particle_in_SHM = Formula(
        [Eq(v , A*omega*sp.cos(omega*t + phi)) , Eq(v , omega*sp.sqrt(A**2 - x**2))],
        {"v" : v , "omega" : omega , "t" : t , "A" : A , "phi" : phi , "x" : x},
        {"v" : "m/s" , "omega" : "rad/s" , "t" : "s" , "A" : "m" , "phi" : "rad" , "x" : "m"}
    )
    Acceleration_of_Particle_in_SHM = Formula(
        [Eq(a , A*(omega**2) * sp.sin(omega*t + phi)) , Eq(a , (omega**2) * x)],
        {"a" : a , "omega" : omega , "phi" : phi , "x" : x , "A" : A , "t" : t},
        {"a" : "m/s²" , "omega" : "rad/s" , "phi" : "rad" , "x" : "m" , "A" : "m" , "t" : "s"}
    )
    Max_Velocity = Formula(
        Eq(v_max , A*omega),
        {"v_max" : v_max , "A" : A , "omega" : omega},
        {"v_max" : "m/s" , "A" : "m" , "omega" : "rad/s"}
    )
    Max_Acceleration = Formula(
        Eq(a_max , A*omega**2),
        {"a_max" : a_max , "A" : A , "omega" : omega},
        {"a_max" : "m/s²" , "A" : "m" , "omega" : "rad/s"}
    )
    Energy_in_SHM = Formula(
        [Eq(KE,sp.Rational(1,2)*m*(omega**2)*(A**2 - x**2)) , Eq(PE , sp.Rational(1,2)*m*(omega**2)*x**2) , Eq(TE,sp.Rational(1,2)*m*(omega**2)*A**2) , Eq(TE,KE+PE)],
        {"KE" : KE , "PE" : PE , "TE" : TE , "m" : m , "omega" : omega , "A" : A , "x" : x},
        {"KE" : "J" , "PE" : "J" , "TE" : "J" , "m" : "kg" , "omega" : "rad/s" , "A" : "m" , "x" : "m"}
    )
    x_v_a_for_PE_equal_KE = Formula(
        [Eq(x , A/sp.sqrt(2)) , Eq(v , omega*A / sp.sqrt(2)) , Eq(a, (omega**2)*A / sp.sqrt(2))],
        {"x" : x, "v" : v , "a" : a , "A" : A , "omega" : omega},
        {"x" : "m" , "v" : "m/s" , "a" : "m/s²" , "A" : "m" , "omega" : "rad/s"}
    )
    Time_Period_of_Pendulum = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/g)),
        {"T" : T , "l" : l , "g" : g},
        {"T" : "s" , "l" : "m" , "g" : "m/s²"}
    )
    Time_Period_of_Pendulum_lift_going_upward_acc_a = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/(g+a))),
        {"T" : T , "l" : l , "g" : g , "a" : a},
        {"T" : "s" , "l" : "m" , "g" : "m/s²" , "a" : "m/s²"}
    )
    Time_Period_of_Pendulum_lift_going_downward_acc_a = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/(g-a))),
        {"T" : T , "l" : l , "g" : g , "a" : a},
        {"T" : "s" , "l" : "m" , "g" : "m/s²" , "a" : "m/s²"}
    )
    Time_Period_of_Pendulum_lift_going_downward_a_greater_than_g = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/(a-g))),
        {"T" : T , "l" : l , "g" : g , "a" : a},
        {"T" : "s" , "l" : "m" , "g" : "m/s²" , "a" : "m/s²"}
    )
    Time_Period_of_Pendulum_lift_going_sideways_acc_a = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/sp.sqrt(g**2 + a**2))),
        {"T" : T , "l" : l , "g" : g , "a" : a},
        {"T" : "s" , "l" : "m" , "g" : "m/s²" , "a" : "m/s²"}
    )
    Time_Period_for_Wedge_sliding = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/(g*sp.cos(theta)))),
        {"T" : T , "l" : l , "g" : g , "theta" : theta},
        {"T" : "s" , "l" : "m" , "g" : "m/s²" , "theta" : "rad"}
    )
    geff_in_rho = Formula(
        Eq(geff , g*(rho_b-rho_l)/rho_b),
        {"geff" : geff , "g" : g , "rho_l" : rho_l , "rho_b" : rho_b},
        {"geff" : "m/s²" , "g" : "m/s²" , "rho_l" : "kg/m³" , "rho_b" : "kg/m³"}
    )
    Pendulum_in_liquid = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(l/geff)),
        {"T" : T , "l" : l , "geff" : geff},
        {"T" : "s" , "l" : "m" , "geff" : "m/s²"}
    )
    Change_in_Temp = Formula(
        Eq(delta_T , Temp_f - Temp_i),
        {"delta_T" : delta_T , "Temp_f" : Temp_f , "Temp_i" : Temp_i},
        {"delta_T" : "K" , "Temp_f" : "K" , "Temp_i" : "K"}
    )
    Effect_of_Temp_in_Pendulum = Formula(
        [Eq(To , 2*sp.pi*sp.sqrt(Li/g)) , Eq(Lf , Li*(1+alpha*delta_T)) , Eq(Tf , 2*sp.pi*sp.sqrt(Lf/g)) , Eq(Tf , To*(1 + sp.Rational(1,2)*alpha*delta_T))],
        {"To" : To , "Tf" : Tf , "Lf" : Lf , "Li" : Li , "g" : g , "delta_T" : delta_T , "alpha" : alpha},
        {"To" : "s" , "Tf" : "s" , "Lf" : "m" , "Li" : "m" , "g" : "m/s²" , "delta_T" : "K" , "alpha" : "K⁻¹"}
    )
    Change_in_Length = Formula(
        Eq(del_l , Lf - Li),
        {"Lf" : Lf , "Li" : Li , "del_l" : del_l},
        {"Lf" : "m" , "Li" : "m" , "del_l" : "m"}
    )
    Effect_of_Elongation_of_thread = Formula(
        [Eq(del_l , M*g*Li/(Y*Area)) , Eq(To , 2*sp.pi*sp.sqrt(Li/g)) , Eq(Tf , 2*sp.pi*sp.sqrt((Li + del_l)/g)) , Eq(Tf , 2*sp.pi*sp.sqrt(Li*(Y*Area + M*g)/(Y*Area*g)))],
        {"del_l" : del_l , "M" : M , "g" : g , "Li" : Li , "Y" : Y , "Area" : Area , "To" : To , "Tf" : Tf},
        {"del_l" : "m" , "M" : "kg" , "g" : "m/s²" , "Li" : "m" , "Y" : "N/m²" , "Area" : "m²" , "To" : "s" , "Tf" : "s"}
    )
    Effect_of_Gravity = Formula(
        [Eq(gh , g*(R/(R+H))**2) ,Eq(To , 2*sp.pi*sp.sqrt(l/g)), Eq(gd , g*(1 - d/R)) , Eq(Th , 2*sp.pi*sp.sqrt(l/gh)) , Eq(Td , 2*sp.pi*sp.sqrt(l/gd))],
        {"gh" : gh , "gd" : gd , "g" : g , "Th" : Th , "Td" : Td , "l" : l , "R" : R , "H" : H , "d" : d , "To" : To},
        {"gh" : "m/s²" , "gd" : "m/s²" , "g" : "m/s²" , "Th" : "s" , "Td" : "s" , "l" : "m" , "R" : "m" , "H" : "m" , "d" : "m" , "To" : "s"}
    )
    Infinite_Pendulum = Formula(
        [Eq(T , 2*sp.pi*sp.sqrt(1/(g*(1/R + 1/l))))],
        {"T" : T , "g" : g , "R" : R , "l" : l},
        {"T" : "s" , "g" : "m/s²" , "R" :"m" , "l" :"m"}
    )
    Torsional_Pendulum = Formula(
        [Eq(T , 2*sp.pi*sp.sqrt(I/C)) ,Eq(tau , C*theta)],
        {"T" : T , "I" : I , "C" : C , "tau" : tau , "theta" : theta},
        {"T" : "s" , "I" : "kg∙m²" , "C" : "N∙m" , "tau" : "N∙m" , "theta" : "rad"}
    )
    Compound_Pendulum = Formula(
        [Eq(tau , m*g*d*theta) , Eq(T , 2*sp.pi*sp.sqrt(I/(m*g*d)))],
        {"tau" : tau , "m" : m , "g" : g , "d" : d , "theta" : theta , "T" : T, "I" : I},
        {"tau" : "N∙m" , "m" : "kg" , "g" : "m/s²" , "d" : "m" , "theta" : "rad" , "T" : "s" , "I" : "kg∙m²"}
    )
    Pendulum_case_of_Radius_of_Gyration = Formula(
        Eq(T , 2*sp.pi*sp.sqrt((Kr**2 + d**2)/(g*d))),
        {"T" : T , "g" : g , "d" : d , "Kr" : Kr},
        {"T" : "s" , "g" : "m/s²" , "d" : "m" , "Kr" : "m"}
    )
        # ✅ RENAMED for accuracy: It's a spring-block system, not a pendulum
    Spring_Block_System = Formula(
        [
            Eq(Fs , K*x), 
            Eq(T , 2*sp.pi*sp.sqrt(m/K)),
            Eq(PE_spring, sp.Rational(1,2)*K*x**2),
            Eq(KE_spring, sp.Rational(1,2)*m*v**2), 
            Eq(TE_spring, sp.Rational(1,2)*K*A**2),
            Eq(TE_spring, PE_spring + KE_spring)
        ],
        {"Fs" : Fs , "K" : K , "x" : x , "m" : m , "T" : T , "PE_spring" : PE_spring , "KE_spring" : KE_spring , "TE_spring" : TE_spring , "v" : v , "A" : A},
        {"Fs" : "N" , "K" : "N/m" , "x" : "m" , "m" : "kg" , "T" : "s" , "PE_spring" : "J" , "KE_spring" : "J" , "TE_spring" : "J" , "v" : "m/s" , "A" : "m"}
    )
    Spring_Block_System_in_liq = Formula(
        Eq(x , M*g*(rho_b-rho_l)/(K*rho_b)),
        {"x" : x , "M" : M , "g" : g , "rho_b" : rho_b , "rho_l" : rho_l , "K" : K},
        {"x" : "m" , "M" : "kg" , "g" : "m/s²" , "rho_b" : "kg/m³" , "rho_l" : "kg/m³" , "K" : "N/m"}
    )
    Spring_Constant_of_Cutting_of_Spring_in_two_parts = Formula(
        [Eq(K1 , K*(l1+l2)/l1) , Eq(K2 , K*(l1+l2)/l2) , Eq(Knew , n*K)],
        {"K1" : K1 , "K2" : K2 , "l1" : l1 , "l2" : l2 , "K" : K , "Knew" : Knew , "n" : n},
        {"K1" : "N/m" , "K2" : "N/m" , "l1" : "m" , "l2" : "m" , "K" : "N/m" , "Knew" : "N/m" , "n" : ""},
    )
    Spring_Constant_of_Series = Formula(
        Eq(Ks , K2*K1/(K2+K1)),
        {"Ks" : Ks , "K1" : K1 , "K2" : K2},
        {"Ks" : "N/m" , "K1" : "N/m" , "K2" : "N/m"}
    )
    Spring_Constant_of_n_indentical_Series = Formula(
        Eq(Ks , K/n),
        {"Ks" : Ks , "K" : K , "n" : n},
        {"Ks" : "N/m" , "K" : "N/m" , "n" : ""}
    )
    Spring_Constant_of_n_indentical_Parallel = Formula(
        Eq(Kp , K*n),
        {"Kp" : Kp , "K" : K , "n" : n},
        {"Kp" : "N/m" , "K" : "N/m" , "n" : ""}
    )
    Spring_Constant_of_Parallel = Formula(
        Eq(Kp , K2+K1),
        {"Kp" : Kp , "K1" : K1 , "K2" : K2},
        {"Kp" : "N/m" , "K1" : "N/m" , "K2" : "N/m"}
    )
    Time_Period_of_Spring_Block_Pendulum_involving_elasticity = Formula(
        Eq(T , 2*sp.pi*sp.sqrt(M*l/(Y*Area))),
        {"T" : T , "M" : M , "l" : l , "Y" : Y , "Area" : Area},
        {"T" : "s" , "M" : "kg" , "l" : "m" , "Y" : "N/m²" , "Area" : "m²"}
    )
    Two_Block_System_using_COM_Frame = Formula(
        [Eq(K1 , K*(l1+l2)/l1) , Eq(K2 , K*(l1+l2)/l2) , Eq(l1 , m2*l/(m1+m2)) , Eq(l2 , m1*l/(m1+m2)) , Eq(T1 , 2*sp.pi*sp.sqrt(m1/K1)) , Eq(T2 , 2*sp.pi*sp.sqrt(m2/K2)) , Eq(T , 2*sp.pi*sp.sqrt((m1*m2)/((m1+m2)*K))) , Eq(mu , m1*m2/(m1+m2)) , Eq(T , 2*sp.pi*sp.sqrt(mu/K))],
        {"K1" : K1 , "K2" : K2 , "K" : K , "l1" : l1 , "l2" : l2 , "m1" : m1 , "m2" : m2 , "mu" : mu , "T1" : T1 , "T2" : T2 , "T" : T , "l" : l},
        {"K1" : "N/m" , "K2" : "N/m" , "K" : "N/m" , "l1" : "m" , "l2" : "m" , "m1" : "kg" , "m2" : "kg" , "mu" : "kg" , "T1" : "s" , "T2" : "s" , "T" : "s" , "l" : "m"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for SHM & Oscillations - CHAIN OPTIMIZED.
        Formulas are broken down into intermediate variables for maximum auto-chaining.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (omega, k, m, T, t, phi, x, f, F, A, v, a, v_max, a_max, KE, PE, TE, 
         l, g, theta, rho_l, rho_b, geff, Temp_f, Temp_i, Lf, Li, alpha, delta_T, 
         To, Tf, del_l, M, Y, Area, gh, gd, d, H, R, Th, Td, C, I, tau, Kr, Fs, 
         K, PE_spring, TE_spring, KE_spring, K1, K2, l1, l2, Knew, Kp, Ks, n, 
         m1, m2, T1, T2, mu) = symbols(
            "omega k m T t phi x f F A v a v_max a_max KE PE TE "
            "l g theta rho_l rho_b geff Temp_f Temp_i Lf Li alpha delta_T "
            "To Tf del_l M Y Area gh gd d H R Th Td C I tau Kr Fs "
            "K PE_spring TE_spring KE_spring K1 K2 l1 l2 Knew Kp Ks n "
            "m1 m2 T1 T2 mu"
        )

        # ── Formulas Dictionary (CHAIN OPTIMIZED) ──────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── CORE SHM KINEMATICS ────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Angular_Frequency_spring"
            : Eq(omega, sp.sqrt(k/m)),

            "Angular_Frequency_period"
            : Eq(omega, 2*sp.pi/T),

            "Period_from_frequency"
            : Eq(T, 1/f),

            "Angular_Frequency_from_freq"
            : Eq(omega, 2*sp.pi*f),

            "SHM_Force"
            : Eq(F, k*x),

            "SHM_Position"
            : Eq(x, A * sp.sin(omega*t + phi)),

            "SHM_Velocity_time"
            : Eq(v, A*omega*sp.cos(omega*t + phi)),

            "SHM_Velocity_displacement"
            : Eq(v, omega*sp.sqrt(A**2 - x**2)),

            "SHM_Acceleration_time"
            : Eq(a, A*(omega**2) * sp.sin(omega*t + phi)),

            "SHM_Acceleration_displacement"
            : Eq(a, (omega**2) * x),

            "SHM_Max_Velocity"
            : Eq(v_max, A*omega),

            "SHM_Max_Acceleration"
            : Eq(a_max, A*omega**2),

            # ════════════════════════════════════════════════════════
            # ── SHM ENERGY ─────────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "SHM_KE"
            : Eq(KE, sp.Rational(1,2)*m*(omega**2)*(A**2 - x**2)),

            "SHM_PE"
            : Eq(PE, sp.Rational(1,2)*m*(omega**2)*x**2),

            "SHM_TE"
            : Eq(TE, sp.Rational(1,2)*m*(omega**2)*A**2),

            "SHM_TE_sum"
            : Eq(TE, KE+PE),

            # ── PE = KE Special Case ──────────────────────────────
            "SHM_PE_eq_KE_x"
            : Eq(x, A/sp.sqrt(2)),

            "SHM_PE_eq_KE_v"
            : Eq(v, omega*A / sp.sqrt(2)),

            "SHM_PE_eq_KE_a"
            : Eq(a, (omega**2)*A / sp.sqrt(2)),

            # ════════════════════════════════════════════════════════
            # ── SIMPLE PENDULUM ────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Pendulum_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/g)),

            "Pendulum_lift_up_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/(g+a))),

            "Pendulum_lift_down_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/(g-a))),

            "Pendulum_lift_down_a_great_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/(a-g))),

            "Pendulum_lift_sideways_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/sp.sqrt(g**2 + a**2))),

            "Pendulum_wedge_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/(g*sp.cos(theta)))),

            # ════════════════════════════════════════════════════════
            # ── PENDULUM IN LIQUID ─────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Pendulum_liquid_geff"
            : Eq(geff, g*(rho_b-rho_l)/rho_b),

            "Pendulum_liquid_T"
            : Eq(T, 2*sp.pi*sp.sqrt(l/geff)),

            # ════════════════════════════════════════════════════════
            # ── PENDULUM EFFECTS (TEMP & ELONGATION) ───────────────
            # ════════════════════════════════════════════════════════

            "Change_in_Temp"
            : Eq(delta_T, Temp_f - Temp_i),

            "Temp_Effect_To"
            : Eq(To, 2*sp.pi*sp.sqrt(Li/g)),

            "Temp_Effect_Lf"
            : Eq(Lf, Li*(1+alpha*delta_T)),

            "Temp_Effect_Tf"
            : Eq(Tf, 2*sp.pi*sp.sqrt(Lf/g)),

            "Temp_Effect_Tf_direct"
            : Eq(Tf, To*(1 + sp.Rational(1,2)*alpha*delta_T)),

            "Change_in_Length"
            : Eq(del_l, Lf - Li),

            "Elong_Thread_del_l"
            : Eq(del_l, M*g*Li/(Y*Area)),

            "Elong_Thread_To"
            : Eq(To, 2*sp.pi*sp.sqrt(Li/g)),

            "Elong_Thread_Tf"
            : Eq(Tf, 2*sp.pi*sp.sqrt((Li + del_l)/g)),

            "Elong_Thread_Tf_direct"
            : Eq(Tf, 2*sp.pi*sp.sqrt(Li*(Y*Area + M*g)/(Y*Area*g))),

            # ════════════════════════════════════════════════════════
            # ── PENDULUM EFFECT OF GRAVITY ─────────────────────────
            # ════════════════════════════════════════════════════════

            "Gravity_gh"
            : Eq(gh, g*(R/(R+H))**2),

            "Gravity_gd"
            : Eq(gd, g*(1 - d/R)),

            "Gravity_Effect_To"
            : Eq(To, 2*sp.pi*sp.sqrt(l/g)),

            "Gravity_Effect_Th"
            : Eq(Th, 2*sp.pi*sp.sqrt(l/gh)),

            "Gravity_Effect_Td"
            : Eq(Td, 2*sp.pi*sp.sqrt(l/gd)),

            # ════════════════════════════════════════════════════════
            # ── SPECIAL PENDULUMS ──────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Infinite_Pendulum_T"
            : Eq(T, 2*sp.pi*sp.sqrt(1/(g*(1/R + 1/l)))),

            "Torsional_T"
            : Eq(T, 2*sp.pi*sp.sqrt(I/C)),

            "Torsional_tau"
            : Eq(tau, C*theta),

            "Compound_tau"
            : Eq(tau, m*g*d*theta),

            "Compound_T"
            : Eq(T, 2*sp.pi*sp.sqrt(I/(m*g*d))),

            "Gyration_Pendulum_T"
            : Eq(T, 2*sp.pi*sp.sqrt((Kr**2 + d**2)/(g*d))),

            # ════════════════════════════════════════════════════════
            # ── SPRING BLOCK SYSTEM ────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Spring_Fs"
            : Eq(Fs, K*x),

            "Spring_T"
            : Eq(T, 2*sp.pi*sp.sqrt(m/K)),

            "Spring_PE"
            : Eq(PE_spring, sp.Rational(1,2)*K*x**2),

            "Spring_KE"
            : Eq(KE_spring, sp.Rational(1,2)*m*v**2),

            "Spring_TE"
            : Eq(TE_spring, sp.Rational(1,2)*K*A**2),

            "Spring_TE_sum"
            : Eq(TE_spring, PE_spring + KE_spring),

            "Spring_liq_x"
            : Eq(x, M*g*(rho_b-rho_l)/(K*rho_b)),

            "Elastic_Spring_T"
            : Eq(T, 2*sp.pi*sp.sqrt(M*l/(Y*Area))),

            # ════════════════════════════════════════════════════════
            # ── SPRING COMBINATIONS ────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Cutting_K1"
            : Eq(K1, K*(l1+l2)/l1),

            "Cutting_K2"
            : Eq(K2, K*(l1+l2)/l2),

            "Cutting_n_Knew"
            : Eq(Knew, n*K),

            "Series_2_Ks"
            : Eq(Ks, K2*K1/(K2+K1)),

            "Series_n_Ks"
            : Eq(Ks, K/n),

            "Parallel_n_Kp"
            : Eq(Kp, K*n),

            "Parallel_2_Kp"
            : Eq(Kp, K2+K1),

            # ════════════════════════════════════════════════════════
            # ── TWO BLOCK SYSTEM (COM FRAME) ───────────────────────
            # ════════════════════════════════════════════════════════

            "Two_Block_K1"
            : Eq(K1, K*(l1+l2)/l1),

            "Two_Block_K2"
            : Eq(K2, K*(l1+l2)/l2),

            "Two_Block_l1"
            : Eq(l1, m2*l/(m1+m2)),

            "Two_Block_l2"
            : Eq(l2, m1*l/(m1+m2)),

            "Two_Block_T1"
            : Eq(T1, 2*sp.pi*sp.sqrt(m1/K1)),

            "Two_Block_T2"
            : Eq(T2, 2*sp.pi*sp.sqrt(m2/K2)),

            "Two_Block_T"
            : Eq(T, 2*sp.pi*sp.sqrt((m1*m2)/((m1+m2)*K))),

            "Two_Block_mu"
            : Eq(mu, m1*m2/(m1+m2)),

            "Two_Block_T_mu"
            : Eq(T, 2*sp.pi*sp.sqrt(mu/K)),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "omega"      : "rad/s",
            "k"          : "N/m",
            "m"          : "kg",
            "T"          : "s",
            "t"          : "s",
            "phi"        : "rad",
            "x"          : "m",
            "f"          : "Hz",
            "F"          : "N",
            "A"          : "m",
            "v"          : "m/s",
            "a"          : "m/s²",
            "v_max"      : "m/s",
            "a_max"      : "m/s²",
            "KE"         : "J",
            "PE"         : "J",
            "TE"         : "J",
            "l"          : "m",
            "g"          : "m/s²",
            "theta"      : "rad",
            "rho_l"      : "kg/m³",
            "rho_b"      : "kg/m³",
            "geff"       : "m/s²",
            "Temp_f"     : "K",
            "Temp_i"     : "K",
            "Lf"         : "m",
            "Li"         : "m",
            "alpha"      : "K⁻¹",
            "delta_T"    : "K",
            "To"         : "s",
            "Tf"         : "s",
            "del_l"      : "m",
            "M"          : "kg",
            "Y"          : "Pa",
            "Area"       : "m²",
            "gh"         : "m/s²",
            "gd"         : "m/s²",
            "d"          : "m",
            "H"          : "m",
            "R"          : "m",
            "Th"         : "s",
            "Td"         : "s",
            "C"          : "N∙m",
            "I"          : "kg∙m²",
            "tau"        : "N∙m",
            "Kr"         : "m",
            "Fs"         : "N",
            "K"          : "N/m",
            "PE_spring"  : "J",
            "TE_spring"  : "J",
            "KE_spring"  : "J",
            "K1"         : "N/m",
            "K2"         : "N/m",
            "l1"         : "m",
            "l2"         : "m",
            "Knew"       : "N/m",
            "Kp"         : "N/m",
            "Ks"         : "N/m",
            "n"          : "",
            "m1"         : "kg",
            "m2"         : "kg",
            "T1"         : "s",
            "T2"         : "s",
            "mu"         : "kg",
        }

        return SmartSolver.solve(formulas, known, find, units)