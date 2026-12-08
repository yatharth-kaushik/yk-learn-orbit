import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector
import math

class KTG_Thermodynamics:
    P1,V1,T1,P2,V2,T2,n1,n2,P,V,T,R,n,M_wt,rho,E_vib,E_Rot_Trans,KB,f_rot_trans,f_vib,Na,U,del_U,del_T,f,Uf,Ui,Tf,Ti,C,Cp,Cv,Qp,Qv,Q,gamma,v_rms,v_avg,v_mp,m,T_A,T_B,T_C,W,del_Q,m_exp,Pf,Pi,Vf,Vi,del_P,del_V,eta,Q_s,Q_r,gamma_mix,Cv_mix,Cp_mix,n_mix,U_mix,Cp1,Cp2,U1,U2,Cv1,Cv2 = symbols("P1 V1 T1 P2 V2 T2 n1 n2 P V T R n M_wt rho E_vib E_Rot_Trans KB f_rot_trans f_vib Na U del_U del_T f Uf Ui Tf Ti C Cp Cv Qp Qv Q gamma v_rms v_avg v_mp m T_A T_B T_C W del_Q m_exp Pf Pi Vf Vi del_P del_V eta Q_s Q_r gamma_mix Cv_mix Cp_mix n_mix U_mix Cp1 Cp2 U1 U2 Cv1 Cv2")
    Boyles_law = Formula(
        Eq(P1*V1,P2*V2),
        {"P1" : P1 , "P2" : P2 , "V1" : V1 , "V2" : V2},
        {"P1" : "Pa" , "P2" : "Pa" , "V1" : "m³" , "V2" : "m³"}
    )
    Charles_law = Formula(
        Eq(V1*T2,V2*T1),
        {"V1" : V1 , "V2" : V2 , "T1" : T1 , "T2" : T2},
        {"V1" : "m³" , "V2" : "m³" , "T1" : "K" , "T2" : "K"}
    )
    Gay_Lussac_law = Formula(
        Eq(P1*T2,P2*T1),
        {"P1" : P1 , "P2" : P2 , "T1" : T1 , "T2" : T2},
        {"P1" : "Pa" , "P2" : "Pa" , "T1" : "K" , "T2" : "K"}
    )
    Avagadros_law = Formula(
        Eq(V1*n2 , V2*n1),
        {"V1" : V1 , "V2" : V2 , "n1" : n1 , "n2" : n2},
        {"V1" : "m³" , "V2" : "m³" , "n1" : "mol" , "n2" : "mol"}
    )
    Ideal_Gas_Equation = Formula(
        [Eq(P*V,n*R*T) , Eq(P*M_wt,rho*R*T)],
        {"P" : P , "V" : V , "n" : n , "R" : R , "T" : T ,"M_wt" : M_wt , "rho" : rho},
        {"P" : "Pa" , "V" : "m³" , "n" : "mol" , "R" : "J/(mol∙K)" , "T" : "K" ,"M_wt" : "kg/mol" , "rho" : "kg/m³"}
    )
    @staticmethod
    def Degree_of_Freedom(Atomicity,orientation=None):
        print("\n📝 Given\n")
        print(f"Atomicity = {Atomicity}\n")
        DofT = 0
        DofR = 0
        if Atomicity==0:
            raise ValueError("Atomcity Can't be Zero")
        elif(Atomicity==1):
            print("Monoatomic Gas")
            DofT = 3
            DofR = 0
            DofV = 0
            Dof = 3*Atomicity
            print(f"Translational Dof (DofT) = {DofT}")
            print(f"Rotational Dof (DofR) = {DofR}")
            print(f"Vibrational Dof (DofV) = {DofV}")
            print(f"Total Dof = DofT + DofR + DofV = {Dof}\n")
        elif(Atomicity==2):
            print("Diatomic Gas")
            DofT = 3
            DofR = 2
            DofV = 3*Atomicity-5
            Dof = 3*Atomicity
            print(f"Translational Dof (DofT) = {DofT}")
            print(f"Rotational Dof (DofR) = {DofR}")
            print(f"Vibrational Dof (DofV) = {DofV}")
            print(f"Total Dof = DofT + DofR + DofV = {Dof}\n")
        elif(Atomicity==3 and orientation == "linear"):
            print("Triatomic Gas")
            print(f"Orientation = {orientation}")
            DofT = 3
            DofR = 2
            DofV = 3*Atomicity - 5
            Dof = 3*Atomicity
            print(f"Translational Dof (DofT) = {DofT}")
            print(f"Rotational Dof (DofR) = {DofR}")
            print(f"Vibrational Dof (DofV) = {DofV}")
            print(f"Total Dof = DofT + DofR + DofV = {Dof}\n")
        elif(Atomicity==3):
            print("Triatomic Gas")
            print(f"Orientation = Non Linear")
            DofT = 3
            DofR = 3
            DofV = 3*Atomicity - 6
            Dof = 3*Atomicity
            print(f"Translational Dof (DofT) = {DofT}")
            print(f"Rotational Dof (DofR) = {DofR}")
            print(f"Vibrational Dof (DofV) = {DofV}")
            print(f"Total Dof = DofT + DofR + DofV = {Dof}\n")
        return {"DofT": DofT, "DofR": DofR, "DofV": DofV, "Dof": Dof}

    Energy_for_dof_of_Rot_Trans = Formula(
        Eq(E_Rot_Trans , sp.Rational(1,2)*KB*T),
        {"E_Rot_Trans" : E_Rot_Trans , "KB" : KB , "T" : T},
        {"E_Rot_Trans" : "J" , "KB" : "J/K" , "T" : "K"}
    )
    Energy_for_1_mol_dof_of_Rot_Trans = Formula(
        Eq(E_Rot_Trans , sp.Rational(1,2)*f_rot_trans*R*T),
        {"E_Rot_Trans" : E_Rot_Trans , "f_rot_trans" : f_rot_trans , "T" : T , "R" : R},
        {"E_Rot_Trans" : "J" , "f_rot_trans" : "" , "T" : "K" , "R" : "J/(mol∙K)"}
    )
    Change_in_Pressure = Formula(
        Eq(del_P , Pf - Pi),
        {"Pf" : Pf , "Pi" : Pi , "del_P" : del_P},
        {"Pf" : "Pa" , "Pi" : "Pa" , "del_P" : "Pa"}
    )
    Energy_for_dof_of_vib = Formula(
        Eq(E_vib ,KB*T),
        {"E_vib" : E_vib , "KB" : KB , "T" : T},
        {"E_vib" : "J" , "KB" : "J/K" , "T" : "K"}
    )
    Energy_for_1_mol_dof_of_vib = Formula(
        Eq(E_vib ,f_vib*R*T),
        {"E_vib" : E_vib , "f_vib" : f_vib , "T" : T , "R" : R},
        {"E_vib" : "J" , "f_vib" : "" , "T" : "K" , "R" : "J/(mol∙K)"}
    )
    Boltzmann_Const = Formula(
        Eq(KB,R/Na),
        {"KB" : KB , "Na" : Na , "R" : R},
        {"KB" : "J/K" , "Na" : "mol⁻¹" , "R" : "J/(mol∙K)"}
    )
    Internal_Energy_General = Formula(
        Eq(U , sp.Rational(1,2)*n*f*R*T),
        {"U" : U , "n" : n , "f" : f , "R" : R , "T" : T},
        {"U" : "J" , "n" : "mol" , "f" : "" , "R" : "J/(mol∙K)" , "T" : "K"}
    )
    Change_in_Internal_Energy = Formula(
        Eq(del_U,Uf-Ui),
        {"del_U" : del_U , "Uf" : Uf , "Ui" : Ui},
        {"del_U" : "J" , "Uf" : "J" , "Ui" : "J"}
    )
    Change_in_Temp = Formula(
        Eq(del_T , Tf-Ti),
        {"del_T" : del_T , "Tf" : Tf , "Ti" : Ti},
        {"del_T" : "K" , "Tf" : "K" , "Ti" : "K"}
    )
    Change_in_Internal_Energy_General = Formula(
        Eq(del_U , sp.Rational(1,2)*n*f*R*del_T),
        {"del_U" : del_U , "n" : n , "f" : f , "R" : R , "del_T" : del_T},
        {"del_U" : "J" , "n" : "mol" , "f" : "" , "R" : "J/(mol∙K)" , "del_T" : "K"}
    )
    Specific_Heat = Formula(
        Eq(Q,n*C*del_T),
        {"Q" : Q , "n" : n , "C" : C , "del_T" : del_T},
        {"Q" : "J" , "n" : "mol" , "C" : "J/(mol∙K)" , "del_T" : "K"}
    )
    Specific_Heat_constant_Volume = Formula(
        Eq(Qv,n*Cv*del_T),
        {"Qv" : Qv , "n" : n , "Cv" : Cv , "del_T" : del_T},
        {"Qv" : "J" , "n" : "mol" , "Cv" : "J/(mol∙K)" , "del_T" : "K"}
    )
    Specific_Heat_constant_Pressure = Formula(
        Eq(Qp,n*Cp*del_T),
        {"Qp" : Qp , "n" : n , "Cp" : Cp , "del_T" : del_T},
        {"Qp" : "J" , "n" : "mol" , "Cp" : "J/(mol∙K)" , "del_T" : "K"}
    )
    Gas_Constant = Formula(
        Eq(R , Cp-Cv),
        {"R" : R , "Cp" : Cp , "Cv" : Cv},
        {"R" : "J/(mol∙K)" , "Cp" : "J/(mol∙K)" , "Cv" : "J/(mol∙K)"}
    )
    Change_in_Internal_Energy_in_Cv = Formula(
        Eq(del_U,n*Cv*del_T),
        {"del_U" : del_U , "n" : n , "Cv" : Cv , "del_T" : del_T},
        {"del_U" : "J" , "n" : "mol" , "Cv" : "J/(mol∙K)" , "del_T" : "K"}
    )
    Mol_Specific_Heat_Const_Volume_in_dof = Formula(
        Eq(Cv, sp.Rational(1,2)*f*R),
        {"Cv" : Cv , "f" : f , "R" : R},
        {"Cv" : "J/(mol∙K)" , "f" : "" , "R" : "J/(mol∙K)"}
    )
    Mol_Specific_Heat_Const_Pressure_in_dof = Formula(
        Eq(Cp, sp.Rational(1,2)*(f+2)*R),
        {"Cp" : Cp , "f" : f , "R" : R},
        {"Cp" : "J/(mol∙K)" , "f" : "" , "R" : "J/(mol∙K)"}
    )
    Gamma_in_Cp_Cv = Formula(
        Eq(gamma,Cp/Cv),
        {"gamma" : gamma , "Cp" : Cp , "Cv" : Cv},
        {"gamma" : "" , "Cp" : "J/(mol∙K)" , "Cv" : "J/(mol∙K)"}
    )
    Gamma_in_dof = Formula(
        Eq(gamma,(f+2)/f),
        {"gamma" : gamma , "f" : f},
        {"gamma" : "" , "f" : ""}
    )
    Velocity_root_mean_square = Formula(
        Eq(v_rms,sp.sqrt((3*R*T)/M_wt)),
        {"v_rms" : v_rms , "R" : R , "T" : T , "M_wt" : M_wt},
        {"v_rms" : "m/s" , "R" : "J/(mol∙K)" , "T" : "K" , "M_wt" : "kg/mol"}
    )
    Velocity_average = Formula(
        Eq(v_avg,sp.sqrt((8*R*T)/(sp.pi*M_wt))),
        {"v_avg" : v_avg , "R" : R , "T" : T , "M_wt" : M_wt},
        {"v_avg" : "m/s" , "R" : "J/(mol∙K)" , "T" : "K" , "M_wt" : "kg/mol"}
    )
    Velocity_most_Probable = Formula(
        Eq(v_mp,sp.sqrt((2*R*T)/M_wt)),
        {"v_mp" : v_mp , "R" : R , "T" : T , "M_wt" : M_wt},
        {"v_mp" : "m/s" , "R" : "J/(mol∙K)" , "T" : "K" , "M_wt" : "kg/mol"}
    )
    Kinetic_Gas_Equation = Formula(
        [Eq(P*V , sp.Rational(1,3)*m*v_rms**2),Eq(P , sp.Rational(1,3)*rho*v_rms**2)],
        {"P" : P , "V" : V , "m" : m , "v_rms" : v_rms , "rho" : rho},
        {"P" : "Pa" , "V" : "m³" , "m" : "kg" , "v_rms" : "m/s" , "rho" : "kg/m³"}
    )
    Zeroth_Law_of_Thermodynamics = Formula(
        [Eq(T_A, T_B), Eq(T_B, T_C), Eq(T_A, T_C)],
        {"T_A" : T_A , "T_B" : T_B , "T_C" : T_C},
        {"T_A" : "K" , "T_B" : "K" , "T_C" : "K"}
    )
    First_Law_of_Thermodynamics = Formula(
        [Eq(Q,del_U+W)],
        {"Q" : Q , "del_U" : del_U , "W" : W},
        {"Q" : "J" , "del_U" : "J" , "W" : "J"},
    )
    @staticmethod
    def Work_from_Pressure(P_expr,var,lower,upper):
        print("\n📝 Given\n")
        print(f"P({var}) = {P_expr}")
        print("\n📐 Formula\n")
        print("W = ∫[v1→v2]PdV")
        print("\n🔄️ Substitution\n")
        print(f"W = ∫({lower}→{upper}) {P_expr} d{var}")
        res1 = integrate(P_expr,var)
        print(f"W = [{res1}]{lower}→{upper}")
        res2 = integrate(P_expr,(var,lower,upper))
        print("\n📄 Result\n")
        print(f"W = {res2} J\n")
        return res2
    @staticmethod
    def Pressure_from_Work(W_expr,var,eval):
        print("\n📝 Given\n")
        print(f"W({var}) = {W_expr}")
        print("\n📐 Formula\n")
        print("P = dw/dV")
        print("\n🔄️ Substitution\n")
        print(f"P = d({W_expr}) / d{var}")
        res1 = diff(W_expr,var)
        print(f"P = {res1}")
        print(f"At {var} = {eval}")
        res2 = res1.subs(var,eval)
        print("\n📄 Result\n")
        print(f"P = {res2} Pa\n")
        return res2
    Work_done_PT_exp_constant = Formula(
        Eq(W, n*R*(m_exp + 1)*(T2 - T1)),
        {"W" : W , "n" : n , "R" : R , "m_exp" : m_exp , "T1" : T1 , "T2" : T2},
        {"W" : "J" , "n" : "mol" , "R" : "J/(mol∙K)" , "m_exp" : "" , "T1" : "K" , "T2" : "K"}
    )
    Work_done_PV_exp_constant_T = Formula(
        Eq(W, n*R*(T1 - T2) / (m_exp - 1)),
        {"W" : W , "n" : n , "R" : R , "T1" : T1 , "T2" : T2 , "m_exp" : m_exp},
        {"W" : "J" , "n" : "mol" , "R" : "J/(mol∙K)" , "T1" : "K" , "T2" : "K" , "m_exp" : ""}
    )
    Cp_Cv_in_Gamma = Formula(
        [Eq(Cv,R/(gamma-1)),Eq(Cp,(gamma*R)/(gamma-1))],
        {"Cp" : Cp , "Cv" : Cv , "gamma" : gamma , "R" : R},
        {"Cp" : "J/(mol∙K)" , "Cv" : "J/(mol∙K)" , "gamma" : "" , "R" : "J/(mol∙K)"}
    )
    Internal_Energy_in_cyclic_Process = Formula(
        Eq(del_U,0),
        {"del_U" : del_U},
        {"del_U" : "J"}
    )
    Isochoric_Process = Formula(
        [Eq(del_U , n*R*del_T/(gamma-1)) , Eq(del_U, V*del_P/(gamma-1)) , Eq(del_U , sp.Rational(1,2)*n*f*R*del_T)],
        {"del_U" : del_U , "n" : n , "R" : R , "del_T" : del_T , "gamma" : gamma , "del_P" : del_P , "V" : V , "f" : f},
        {"del_U" : "J" , "n" : "mol" , "R" : "J/(mol∙K)" , "del_T" : "K" , "gamma" : "" , "del_P" : "Pa" , "V" : "m³" , "f" : ""}
    )
    Isobaric_Process = Formula(
        [Eq(W , P*del_V) , Eq(W , n*R*del_T) , Eq(del_U , (P*del_V)/(gamma-1)) , Eq(del_U , sp.Rational(1,2)*n*f*R*del_T) , Eq(del_U , n*R*del_T/(gamma-1))],
        {"W" : W , "P" : P , "del_V" : del_V , "del_T" : del_T , "del_U" : del_U , "gamma" : gamma , "n" : n , "R" : R , "f" : f},
        {"W" : "J" , "P" : "Pa" , "del_V" : "m³" , "del_T" : "K" , "del_U" : "J" , "gamma" : "" , "n" : "mol" , "R" : "J/(mol∙K)" , "f" : ""}
    )
    Isothermal_Process = Formula(
        [Eq(W , n*R*T*log(Pi/Pf)) , Eq(W , n*R*T*log(Vf/Vi)) , Eq(del_U,0) , Eq(Q,W)],
        {"W" : W , "n" : n , "R" : R , "T" : T , "Pf" : Pf , "Pi" : Pi , "Vf" : Vf , "Vi" : Vi , "del_U" : del_U , "Q" : Q},
        {"W" : "J" , "n" : "mol" , "R" : "J/(mol∙K)" , "T" : "K" , "Pf" : "Pa" , "Pi" : "Pa" , "Vf" : "m³" , "Vi" : "m³" , "del_U" : "J" , "Q" : "J"}
    )
    Adiabatic_Process = Formula(
        [Eq(P1*V1**gamma,P2*V2**gamma) , Eq(T1*V1**(gamma-1),T2*V2**(gamma-1)) , Eq((T1**gamma)*(P1**(1-gamma)) , (T2**gamma)*(P2**(1-gamma))) , Eq(del_U , (P2*V2 - P1*V1)/(gamma-1)) , Eq(W , (P2*V2 - P1*V1)/(1-gamma)) , Eq(Q,0) ,Eq(W , -del_U)],
        {"P1" : P1 , "P2" : P2 , "V1" : V1 , "V2" : V2 , "T1" : T1 , "T2" : T2 , "gamma" : gamma , "del_U" : del_U , "W" : W , "Q" : Q},
        {"P1" : "Pa" , "P2" : "Pa" , "V1" : "m³" , "V2" : "m³" , "T1" : "K" , "T2" : "K" , "gamma" : "" , "del_U" : "J" , "W" : "J" , "Q" : "J"}
    )
    Efficiency = Formula(
        [Eq(eta , W / Q_s) , Eq(eta , 1 - Q_r/Q_s)],
        {"eta" : eta , "W" : W , "Q_s" : Q_s , "Q_r" : Q_r},
        {"eta" : "" , "W" : "J" , "Q_s" : "J" , "Q_r" : "J"}
    )
    Mixing_of_gases = Formula(
        [Eq(gamma_mix,(n1*Cp1 + n2*Cp2)/(n1*Cv1 + n2*Cv2)) , Eq(n_mix,n1+n2) , Eq(U_mix,U1+U2) , Eq(Cv_mix , (n1*Cv1 + n2*Cv2)/(n1+n2)) , Eq(Cp_mix , (n1*Cp1 + n2*Cp2)/(n1+n2))],
        {"gamma_mix" : gamma_mix , "n_mix" : n_mix , "U_mix" : U_mix , "Cp_mix" : Cp_mix , "Cv_mix" : Cv_mix , "n1" : n1 , "n2" : n2 , "Cp1" : Cp1 , "Cp2" : Cp2 , "Cv1" : Cv1 , "Cv2" : Cv2 , "U1" : U1 , "U2" : U2},
        {"gamma_mix" : "" , "n_mix" : "mol" , "U_mix" : "J" , "Cp_mix" : "J/(mol∙K)" , "Cv_mix" : "J/(mol∙K)" , "n1" : "mol" , "n2" : "mol" , "Cp1" : "J/(mol∙K)" , "Cp2" : "J/(mol∙K)" , "Cv1" : "J/(mol∙K)" , "Cv2" : "J/(mol∙K)" , "U1" : "J" , "U2" : "J"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for KTG & Thermodynamics - CHAIN OPTIMIZED.
        Formulas are broken down into intermediate variables for maximum auto-chaining.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (P1, V1, T1, P2, V2, T2, n1, n2, P, V, T, R, n, M_wt, rho, E_vib, 
         E_Rot_Trans, KB, f_rot_trans, f_vib, Na, U, del_U, del_T, f, Uf, Ui, 
         Tf, Ti, C, Cp, Cv, Qp, Qv, Q, gamma, v_rms, v_avg, v_mp, m, T_A, 
         T_B, T_C, W, del_Q, Pf, Pi, Vf, Vi, del_P, del_V, eta, Q_s, Q_r, 
         gamma_mix, Cv_mix, Cp_mix, n_mix, U_mix, Cp1, Cp2, U1, U2, Cv1, Cv2, 
         m_exp) = symbols(
            "P1 V1 T1 P2 V2 T2 n1 n2 P V T R n M_wt rho E_vib "
            "E_Rot_Trans KB f_rot_trans f_vib Na U del_U del_T f Uf Ui "
            "Tf Ti C Cp Cv Qp Qv Q gamma v_rms v_avg v_mp m T_A "
            "T_B T_C W del_Q Pf Pi Vf Vi del_P del_V eta Q_s Q_r "
            "gamma_mix Cv_mix Cp_mix n_mix U_mix Cp1 Cp2 U1 U2 Cv1 Cv2 "
            "m_exp"
        )

        # ── Formulas Dictionary (CHAIN OPTIMIZED) ──────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── GAS LAWS ───────────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Boyles_law"
            : Eq(P1 * V1, P2 * V2),

            "Charles_law"
            : Eq(V1 * T2, V2 * T1),

            "Gay_Lussac_law"
            : Eq(P1 * T2, P2 * T1),

            "Avagadros_law"
            : Eq(V1 * n2, V2 * n1),

            "Ideal_Gas_Equation_PV"
            : Eq(P * V, n * R * T),

            "Ideal_Gas_Equation_density"
            : Eq(P * M_wt, rho * R * T),

            # ════════════════════════════════════════════════════════
            # ── DEGREES OF FREEDOM & ENERGY ────────────────────────
            # ════════════════════════════════════════════════════════

            "Energy_dof_Rot_Trans_molecule"
            : Eq(E_Rot_Trans, sp.Rational(1, 2) * KB * T),

            "Energy_dof_Rot_Trans_mole"
            : Eq(E_Rot_Trans, sp.Rational(1, 2) * f_rot_trans * R * T),

            "Energy_dof_vib_molecule"
            : Eq(E_vib, KB * T),

            "Energy_dof_vib_mole"
            : Eq(E_vib, f_vib * R * T),

            "Boltzmann_Const"
            : Eq(KB, R / Na),

            # ════════════════════════════════════════════════════════
            # ── INTERNAL ENERGY & CHANGES ──────────────────────────
            # ════════════════════════════════════════════════════════

            "Internal_Energy_General"
            : Eq(U, sp.Rational(1, 2) * n * f * R * T),

            "Change_in_Internal_Energy"
            : Eq(del_U, Uf - Ui),

            "Change_in_Temp"
            : Eq(del_T, Tf - Ti),

            "Change_in_Pressure"
            : Eq(del_P, Pf - Pi),

            "Change_in_Volume"
            : Eq(del_V, Vf - Vi),

            "Change_in_Internal_Energy_General"
            : Eq(del_U, sp.Rational(1, 2) * n * f * R * del_T),

            "Change_in_Internal_Energy_Cv"
            : Eq(del_U, n * Cv * del_T),

            "Cyclic_Process_del_U"
            : Eq(del_U, 0),

            # ════════════════════════════════════════════════════════
            # ── SPECIFIC HEAT & GAMMA ──────────────────────────────
            # ════════════════════════════════════════════════════════

            "Specific_Heat_General"
            : Eq(Q, n * C * del_T),

            "Specific_Heat_Const_Vol"
            : Eq(Qv, n * Cv * del_T),

            "Specific_Heat_Const_Pres"
            : Eq(Qp, n * Cp * del_T),

            "Mayers_Law"
            : Eq(R, Cp - Cv),

            "Cv_in_dof"
            : Eq(Cv, sp.Rational(1, 2) * f * R),

            "Cp_in_dof"
            : Eq(Cp, sp.Rational(1, 2) * (f + 2) * R),

            "Gamma_in_Cp_Cv"
            : Eq(gamma, Cp / Cv),

            "Gamma_in_dof"
            : Eq(gamma, (f + 2) / f),

            "Cv_in_gamma"
            : Eq(Cv, R / (gamma - 1)),

            "Cp_in_gamma"
            : Eq(Cp, (gamma * R) / (gamma - 1)),

            # ════════════════════════════════════════════════════════
            # ── GAS VELOCITIES ─────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Velocity_root_mean_square"
            : Eq(v_rms, sp.sqrt((3 * R * T) / M_wt)),

            "Velocity_average"
            : Eq(v_avg, sp.sqrt((8 * R * T) / (sp.pi * M_wt))),

            "Velocity_most_Probable"
            : Eq(v_mp, sp.sqrt((2 * R * T) / M_wt)),

            # ════════════════════════════════════════════════════════
            # ── KINETIC GAS EQUATION ───────────────────────────────
            # ════════════════════════════════════════════════════════

            "Kinetic_Gas_Equation_PV"
            : Eq(P * V, sp.Rational(1, 3) * m * v_rms**2),

            "Kinetic_Gas_Equation_density"
            : Eq(P, sp.Rational(1, 3) * rho * v_rms**2),

            # ════════════════════════════════════════════════════════
            # ── LAWS OF THERMODYNAMICS ─────────────────────────────
            # ════════════════════════════════════════════════════════

            "Zeroth_Law_AB"
            : Eq(T_A, T_B),

            "Zeroth_Law_BC"
            : Eq(T_B, T_C),

            "Zeroth_Law_AC"
            : Eq(T_A, T_C),

            "First_Law_of_Thermodynamics"
            : Eq(Q, del_U + W),

            # ════════════════════════════════════════════════════════
            # ── THERMODYNAMIC PROCESSES ────────────────────────────
            # ════════════════════════════════════════════════════════

            # ── ISOCHORIC ──────────────────────────────────────────
            "Isochoric_del_U_Cv"
            : Eq(del_U, n * R * del_T / (gamma - 1)),

            "Isochoric_del_U_P"
            : Eq(del_U, V * del_P / (gamma - 1)),

            "Isochoric_del_U_f"
            : Eq(del_U, sp.Rational(1, 2) * n * f * R * del_T),

            # ── ISOBARIC ──────────────────────────────────────────
            "Isobaric_Work_PdV"
            : Eq(W, P * del_V),

            "Isobaric_Work_nRdT"
            : Eq(W, n * R * del_T),

            "Isobaric_del_U_PdV"
            : Eq(del_U, (P * del_V) / (gamma - 1)),

            "Isobaric_del_U_f"
            : Eq(del_U, sp.Rational(1, 2) * n * f * R * del_T),

            "Isobaric_del_U_Cv"
            : Eq(del_U, n * R * del_T / (gamma - 1)),

            # ── ISOTHERMAL ────────────────────────────────────────
            "Isothermal_Work_P"
            : Eq(W, n * R * T * log(Pi / Pf)),

            "Isothermal_Work_V"
            : Eq(W, n * R * T * log(Vf / Vi)),

            "Isothermal_del_U"
            : Eq(del_U, 0),

            "Isothermal_Heat"
            : Eq(Q, W),

            # ── ADIABATIC ─────────────────────────────────────────
            "Adiabatic_PV"
            : Eq(P1 * V1**gamma, P2 * V2**gamma),

            "Adiabatic_TV"
            : Eq(T1 * V1**(gamma - 1), T2 * V2**(gamma - 1)),

            "Adiabatic_TP"
            : Eq((T1**gamma) * (P1**(1 - gamma)), (T2**gamma) * (P2**(1 - gamma))),

            "Adiabatic_del_U"
            : Eq(del_U, (P2 * V2 - P1 * V1) / (gamma - 1)),

            "Adiabatic_Work"
            : Eq(W, (P2 * V2 - P1 * V1) / (1 - gamma)),

            "Adiabatic_Heat"
            : Eq(Q, 0),

            "Adiabatic_Work_from_del_U"
            : Eq(W, -del_U),

            # ── POLYTROPIC (PT^m and PV^m) ───────────────────────
            "Work_PT_exp_constant"
            : Eq(W, n * R * (m_exp + 1) * (T2 - T1)),

            "Work_PV_exp_constant_T"
            : Eq(W, n * R * (T1 - T2) / (m_exp - 1)),

            # ════════════════════════════════════════════════════════
            # ── HEAT ENGINES ───────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Efficiency_Work"
            : Eq(eta, W / Q_s),

            "Efficiency_Heat"
            : Eq(eta, 1 - Q_r / Q_s),

            # ════════════════════════════════════════════════════════
            # ── MIXING OF GASES ───────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Mixing_gamma"
            : Eq(gamma_mix, (n1 * Cp1 + n2 * Cp2) / (n1 * Cv1 + n2 * Cv2)),

            "Mixing_n"
            : Eq(n_mix, n1 + n2),

            "Mixing_U"
            : Eq(U_mix, U1 + U2),

            "Mixing_Cv"
            : Eq(Cv_mix, (n1 * Cv1 + n2 * Cv2) / (n1 + n2)),

            "Mixing_Cp"
            : Eq(Cp_mix, (n1 * Cp1 + n2 * Cp2) / (n1 + n2)),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "P1"           : "Pa",
            "V1"           : "m³",
            "T1"           : "K",
            "P2"           : "Pa",
            "V2"           : "m³",
            "T2"           : "K",
            "n1"           : "mol",
            "n2"           : "mol",
            "P"            : "Pa",
            "V"            : "m³",
            "T"            : "K",
            "R"            : "J/(mol∙K)",
            "n"            : "mol",
            "M_wt"         : "kg/mol",
            "rho"          : "kg/m³",
            "E_vib"        : "J",
            "E_Rot_Trans"  : "J",
            "KB"           : "J/K",
            "f_rot_trans"  : "",
            "f_vib"        : "",
            "Na"           : "mol⁻¹",
            "U"            : "J",
            "del_U"        : "J",
            "del_T"        : "K",
            "f"            : "",
            "Uf"           : "J",
            "Ui"           : "J",
            "Tf"           : "K",
            "Ti"           : "K",
            "C"            : "J/(mol∙K)",
            "Cp"           : "J/(mol∙K)",
            "Cv"           : "J/(mol∙K)",
            "Qp"           : "J",
            "Qv"           : "J",
            "Q"            : "J",
            "gamma"        : "",
            "v_rms"        : "m/s",
            "v_avg"        : "m/s",
            "v_mp"         : "m/s",
            "m"            : "kg",
            "T_A"          : "K",
            "T_B"          : "K",
            "T_C"          : "K",
            "W"            : "J",
            "del_Q"        : "J",
            "Pf"           : "Pa",
            "Pi"           : "Pa",
            "Vf"           : "m³",
            "Vi"           : "m³",
            "del_P"        : "Pa",
            "del_V"        : "m³",
            "eta"          : "",
            "Q_s"          : "J",
            "Q_r"          : "J",
            "gamma_mix"    : "",
            "Cv_mix"       : "J/(mol∙K)",
            "Cp_mix"       : "J/(mol∙K)",
            "n_mix"        : "mol",
            "U_mix"        : "J",
            "Cp1"          : "J/(mol∙K)",
            "Cp2"          : "J/(mol∙K)",
            "U1"           : "J",
            "U2"           : "J",
            "Cv1"          : "J/(mol∙K)",
            "Cv2"          : "J/(mol∙K)",
            "m_exp"        : "",
        }

        return SmartSolver.solve(formulas, known, find, units)