import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector
import math

class Thermal_Properties_of_Matter:
    T_C,T_F,T_K,Lf,Lo,delta_T,alpha,Af,Ao,Vf,Vo,F,Y,A,rho_f,rho_o,Tf,Ti,Time_f,Time_i,nf,no,df,do,omegaf,omegao,Io,If,Ro,Rf,M,alpha_c,alpha_L,alpha_x,alpha_y,alpha_z,beta,gamma,alpha_eff,L1,L2,alpha1,alpha2,R,d,Q,m,S,L,C,Lf,Lv,T1,T2,H,K,A,x,R,Rs,Rp,R1,R2,T,K1,K2,b,a,Ab,Em,E_Ab,E_Em,E_in,E_Black,sigma,Ts,Tb,Hin,Hout,Hnet,R_c = symbols("T_C T_F T_K Lf Lo delta_T alpha Af Ao Vf Vo F Y A rho_f rho_o Tf Ti Time_f Time_i nf no df do omegaf omegao Io If Ro Rf M alpha_c alpha_L alpha_x alpha_y alpha_z beta gamma alpha_eff L1 L2 alpha1 alpha2 R d Q m S L C Lf Lv T1 T2 H K A x R Rs Rp R1 R2 T K1 K2 b a Ab Em E_Ab E_Em E_in E_Black sigma Ts Tb Hin Hout Hnet R_c")
    Diff_in_temp = Formula(
        Eq(delta_T , Tf-Ti),
        {"delta_T" : delta_T , "Tf" : Tf , "Ti" : Ti},
        {"delta_T" : "K" , "Tf" : "K" , "Ti" : "K"}
    )
    Temp_in_C = Formula(
        Eq(T_C,sp.Rational(5,9) * (T_F - 32)),
        {"T_C" : T_C , "T_F" : T_F},
        {"T_C" : "°C" , "T_F" : "°F"}
    )
    Temp_in_K = Formula(
        Eq(T_K , T_C + 273.15),
        {"T_C" : T_C , "T_K" : T_K},
        {"T_C" : "°C" , "T_K" : "K"}
    )
    Linear_Expansion = Formula(
        Eq(Lf , Lo*(1 + alpha*delta_T)),
        {"Lf" : Lf , "Lo" : Lo , "alpha" : alpha , "delta_T" : delta_T},
        {"Lf" : "m" , "Lo" : "m" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    Areal_Expansion = Formula(
        Eq(Af , Ao*(1 + 2*alpha*delta_T)),
        {"Af" : Af , "Ao" : Ao , "alpha" : alpha , "delta_T" : delta_T},
        {"Af" : "m²" , "Ao" : "m²" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    Volumetric_Expansion = Formula(
        Eq(Vf , Vo*(1 + 3*alpha*delta_T)),
        {"Vf" : Vf , "Vo" : Vo , "alpha" : alpha , "delta_T" : delta_T},
        {"Vf" : "m³" , "Vo" : "m³" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    Thermal_Stress = Formula(
        Eq(F , Y*A*alpha*delta_T),
        {"F" : F , "Y" : Y , "A" : A , "alpha" : alpha , "delta_T" : delta_T},
        {"F" : "N" , "Y" : "N/m²" , "A" : "m²" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    Variation_of_densities_wrt_temp = Formula(
        Eq(rho_f , rho_o*(1 - 3*alpha*delta_T)),
        {"rho_f" : rho_f , "rho_o" : rho_o , "alpha" : alpha , "delta_T" : delta_T},
        {"rho_f" : "kg/m³" , "rho_o" : "kg/m³" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    Variation_of_Time_Period_wrt_temp = Formula(
        Eq(Time_f , Time_i*(1 + sp.Rational(1,2)*alpha*delta_T)),
        {"Time_f" : Time_f , "Time_i" : Time_i , "alpha" : alpha , "delta_T" : delta_T},
        {"Time_f" : "s" , "Time_i" : "s" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    @staticmethod
    def Time_Lost_Gained_Cases(Tf,Ti):
        print("\n📝 Given\n")
        print(f"Tf = {Tf} K")
        print(f"Ti = {Ti} K")
        print("\n🎯Calculating △T\n")
        print("📐 Formula\n")
        print("△T = Tf - Ti")
        print("\n🔄️ Substitution\n")
        print(f"△T = {Tf} - {Ti}")
        print("\n📄 Result\n")
        res = Tf - Ti
        print(f"△T = {res}\n")
        print("🔍Checking Condition\n")
        if res>0:
            print("△T = +ve")
            print("Time Period Increase ↑ or Time Lost\n")
        else:
            print("△T = -ve")
            print("Time Period Decrease ↓ or Time Gain\n")
        return res
    Expansion_of_metallic_scale = Formula(
        [Eq(nf , no*(1 - alpha*delta_T)),Eq(df , do*(1 + alpha*delta_T))],
        {"nf" : nf , "no" : no , "df" : df , "do" : do , "alpha" : alpha , "delta_T" : delta_T},
        {"nf" : "" , "no" : "" , "df" : "m" , "do" : "m" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    Heating_of_body_while_Rotating = Formula(
        [Eq(Io*omegao , If*omegaf) , Eq(Io , M*Ro**2) , Eq(If , M*Rf**2) ,Eq(omegaf,omegao*(1 - 2*alpha*delta_T)) , Eq(Rf , Ro*(1 + alpha*delta_T))],
        {"omegaf" : omegaf , "omegao" : omegao , "Io" : Io , "If" : If , "M" : M , "Rf" : Rf , "Ro" : Ro , "alpha" : alpha , "delta_T" : delta_T},
        {"omegaf" : "rad/s" , "omegao" : "rad/s" , "Io" : "kg∙m²" , "If" : "kg∙m²" , "M" : "kg" , "Rf" : "m" , "Ro" : "m" , "alpha" : "K⁻¹" , "delta_T" : "K"}
    )
    @staticmethod
    def Water_overflowing_cases(alpha_c,alpha_L,vo,Tf,Ti,Area):
        print("\n📝 Given\n")
        print(f"αc = {alpha_c} K⁻¹")
        print(f"αL = {alpha_L} K⁻¹")
        print(f"Vo = {vo} m³")
        print(f"Tf = {Tf} K")
        print(f"Ti = {Ti} K")
        print("\n📐 Formula Used\n")
        print("1. △T = Tf - Ti")
        print("2. Vfc = Vo(1 + 3αc△T)")
        print("3. VfL = Vo(1 + 3αL△T)")
        print("4. △V = VfL - Vfc")
        print("\n🔄️Substitution\n")
        print("1. △T = Tf - Ti")
        print(f"1. △T = {Tf} - {Ti} \n")
        res1 = Tf-Ti       
        print("2. Vfc = Vo(1 + 3αc△T)")
        print(f"2. Vfc = {vo}∙(1 + 3∙{alpha_c}∙{Tf-Ti})")
        print(f"2. Vfc = {vo}∙(1 + {3*alpha_c*(Tf-Ti)})")
        print(f"2. Vfc = {vo}∙({1 + 3*alpha_c*(Tf-Ti)})\n")
        res2 = vo*(1 + 3*alpha_c*(Tf-Ti))
        print("3. VfL = Vo(1 + 3αL△T)")
        print(f"3. VfL = {vo}∙(1 + 3∙{alpha_L}∙{Tf-Ti})")
        print(f"3. VfL = {vo}∙(1 + {3*alpha_L*(Tf-Ti)})")
        print(f"3. VfL = {vo}∙({1 + 3*alpha_L*(Tf-Ti)})\n")
        res3 = vo*(1 + 3*alpha_L*(Tf-Ti))
        print("4. △V = VfL - Vfc")
        print(f"4. △V = {vo*(1 + 3*alpha_L*(Tf-Ti))} - {vo*(1 + 3*alpha_c*(Tf-Ti))}\n")
        res4 = res3 - res2
        print("\n📄 Result\n")
        print(f"1. △T = {res1} K")
        print(f"2. Vfc = {res2} m³")
        print(f"3. VfL = {res3} m³")
        print(f"4. △V = {res4} m³")
        print("\n🔍Checking Condition\n")
        if alpha_L>alpha_c:
            print("△V = +ve")
            print("Overflow\n")
        elif alpha_L<alpha_c:
            print("△V = -ve")
            print("Level to Liquid Fall")
            print("h = Vo△T(3αc - 3αL) / A")
            print(f"h = {vo}∙{Tf - Ti}∙(3∙{alpha_c} - 3∙{alpha_L}) / {Area}")
            res5 = (vo * (Tf - Ti) * (3*alpha_c - 3*alpha_L))/(Area)
            print(f"h = {res5} m\n")
        else:
            print("△V = 0")
            print("Level Maintain\n")
        return res4
    @staticmethod
    def Effect_of_heating_on_buoyancy(Bo,Tf,Ti,alpha_b,alpha_L):
        print("\n📝 Given\n")
        print(f"Bo = {Bo} N")
        print(f"Tf = {Tf} K")
        print(f"Ti = {Ti} K")
        print(f"αb = {alpha_b} K⁻¹")
        print(f"αL = {alpha_L} K⁻¹")
        print("\n📐 Formula\n")
        print("Bf = Bo[1 + 3αb△T]/[1 + 3αL△T]")
        print("\n🔄️Substitution\n")
        print(f"Bf = {Bo}∙[1 + 3∙{alpha_b}∙{Tf - Ti}] / [1 + 3∙{alpha_L}∙{Tf - Ti}]")
        res  = Bo*(1 + 3*alpha_b*(Tf - Ti))/(1 + 3*alpha_L*(Tf - Ti))
        print("\n📄 Result\n")
        print(f"Bf = {round(res,3)} N")
        print("\n🔍 Checking Condition\n")
        if alpha_b>alpha_L:
            print("Bf increases ↑")
            print("Body will Go up\n")
        elif alpha_b<alpha_L:
            print("Bf decreases ↓")
            print("Body will sink\n")
        else:
            print("Bf = Bo")
            print("Body at Rest\n")
        return round(res, 3)
    Beta_gamma_for_Anisotropic = Formula(
        [Eq(beta , alpha_x+alpha_y),Eq(gamma , alpha_x+alpha_y+alpha_z)],
        {"beta" : beta , "gamma" : gamma , "alpha_x" : alpha_x , "alpha_y" : alpha_y , "alpha_z" : alpha_z},
        {"beta" : "K⁻¹" , "gamma" : "K⁻¹" , "alpha_x" : "K⁻¹" , "alpha_y" : "K⁻¹" , "alpha_z" : "K⁻¹"}
    )
    Beta_gamma_for_Isotropic = Formula(
        [Eq(beta , 2*alpha) , Eq(gamma , 3*alpha)],
        {"beta" : beta , "gamma" : gamma , "alpha" : alpha},
        {"beta" : "K⁻¹" , "gamma" : "K⁻¹" , "alpha" : "K⁻¹"}
    )
    Two_Wires_Joint_Together_end_to_end = Formula(
        [Eq(alpha_eff , (L1*alpha1 + L2*alpha2)/(L1+L2)) , Eq(L1*(1+(alpha1*delta_T)) + L2*(1 + (alpha2*delta_T)) , (L1 + L2)*(1 + alpha_eff*delta_T))],
        {"alpha_eff" : alpha_eff , "L1" : L1 , "L2" : L2 , "alpha1" : alpha1 , "alpha2" : alpha2 , "delta_T" : delta_T},
        {"alpha_eff" : "K⁻¹" , "L1" : "m" , "L2" : "m" , "alpha1" : "K⁻¹" , "alpha2" : "K⁻¹" , "delta_T" : "K"}
    )
    Two_Wires_Joint_Together_side_by_side = Formula(
        Eq(R , (2*d + (alpha1+alpha2)*delta_T*d)/(2*delta_T*(alpha2-alpha1))),
        {"alpha1" : alpha1 , "alpha2" : alpha2 , "delta_T" : delta_T , "R" : R, "d" : d},
        {"alpha1" : "K⁻¹" , "alpha2" : "K⁻¹" , "delta_T" : "K" , "R" : "m" , "d" : "m"}
    )
    Heat_in_Temp_change = Formula(
        Eq(Q , m*S*delta_T),
        {"Q" : Q , "m" : m , "S" : S , "delta_T" : delta_T},
        {"Q" : "J" , "m" : "kg" , "S" : "J/kg∙K" , "delta_T" : "K"}
    )
    Heat_in_latent_heat = Formula(
        Eq(Q , m*L),
        {"Q" : Q , "m" : m , "L" : L},
        {"Q" : "J" , "m" : "kg" , "L" : "J/kg"}
    )
    Heat_in_Heat_Capacity = Formula(
        Eq(Q , C*delta_T),
        {"Q" : Q , "C" : C , "delta_T" : delta_T},
        {"Q" : "J" , "C" : "J/K" , "delta_T" : "K"}
    )
    @staticmethod
    def Phase_Tranformation_from_Ti_to_Tf(Ti,Tf,m,S_ice,S_water,S_steam,Lf,Lv):
        print("\n📝Given\n")
        print(f"Ti = {Ti} K")
        print(f"Tf = {Tf} K")
        print(f"m = {m} kg")
        res = 0
        
        # ── HEATING CASES (Tf > Ti) ────────────────────────────────
        if Tf > Ti:
            if Ti>=273 and Tf<=373: # Water to Water
                print(f"S_water = {S_water} J/kg∙K")
                print("\n📐Formula\n")
                print("Q = mS_water△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_water}∙({Tf} - {Ti})")
                res = m*S_water*(Tf-Ti)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Absorbed)\n")
                
            elif Ti<273 and Tf<=273: # Ice to Ice
                print(f"S_ice = {S_ice} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS_ice△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_ice}∙({Tf} - {Ti})")
                res = m*S_ice*(Tf-Ti)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Absorbed)\n")
                
            elif Ti>=373 and Tf>373: # Steam to Steam
                print(f"S_steam = {S_steam} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS_steam△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_steam}∙({Tf} - {Ti})")
                res = m*S_steam*(Tf-Ti)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Absorbed)\n")
                
            elif Ti<273 and Tf>273 and Tf<=373: # Ice to Water
                print(f"Lf = {Lf} J/kg")
                print(f"S_ice = {S_ice} J/kg∙K")
                print(f"S_water = {S_water} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS_ice△T + mLf + mS_water△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_ice}∙({273} - {Ti}) + {m}∙{Lf} + {m}∙{S_water}∙({Tf} - {273})")
                res = m*S_ice*(273-Ti) + m*Lf + m*S_water*(Tf - 273)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Absorbed)\n")
                
            elif Ti>=273 and Ti<373 and Tf>373: # Water to Steam (BUG FIXED HERE)
                print(f"S_water = {S_water} J/kg∙K")
                print(f"S_steam = {S_steam} J/kg∙K")
                print(f"Lv = {Lv} J/kg")
                print("\n📐 Formula\n")
                print("Q = mS_water△T + mLv + mS_steam△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_water}∙({373} - {Ti}) + {m}∙{Lv} + {m}∙{S_steam}∙({Tf} - {373})")
                res = m*S_water*(373-Ti) + m*Lv + m*S_steam*(Tf - 373) # <--- 373-Ti corrected
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Absorbed)\n")
                
            elif Ti<273 and Tf>373: # Ice to Steam
                print(f"S_ice = {S_ice} J/kg∙K")
                print(f"S_water = {S_water} J/kg∙K")
                print(f"S_steam = {S_steam} J/kg∙K")
                print(f"Lv = {Lv} J/kg")
                print(f"Lf = {Lf} J/kg")
                print("\n📐 Formula\n")
                print("Q = mS_ice△T + mLf + mS_water△T + mLv + mS_steam△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_ice}∙({273}-{Ti}) + {m}∙{Lf} + {m}∙{S_water}∙({373} - {273}) + {m}∙{Lv} + {m}∙{S_steam}∙({Tf} - {373})")
                res = m*S_ice*(273-Ti) + m*Lf + m*S_water*(373-273) + m*Lv + m*S_steam*(Tf-373)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Absorbed)\n")

        # ── COOLING CASES (Tf < Ti) ────────────────────────────────
        elif Tf < Ti:
            if Ti>=273 and Tf>=273 and Tf<=373: # Water to Water
                print(f"S_water = {S_water} J/kg∙K")
                print("\n📐Formula\n")
                print("Q = mS△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_water}∙({Tf} - {Ti})")
                res = m*S_water*(Tf-Ti)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Released)\n")
                
            elif Ti>373 and Tf>373: # Steam to Steam
                print(f"S_steam = {S_steam} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_steam}∙({Tf} - {Ti})")
                res = m*S_steam*(Tf-Ti)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Released)\n")
                
            elif Ti>373 and Tf>=273 and Tf<373: # Steam to Water
                print(f"S_steam = {S_steam} J/kg∙K")
                print(f"Lv = {Lv} J/kg")
                print(f"S_water = {S_water} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS_steam△T - mLv + mS_water△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_steam}∙({373} - {Ti}) - {m}∙{Lv} + {m}∙{S_water}∙({Tf} - {373})")
                res = m*S_steam*(373-Ti) - m*Lv + m*S_water*(Tf - 373)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Released)\n")
                
            elif Ti>=273 and Ti<373 and Tf<273: # Water to Ice
                print(f"S_water = {S_water} J/kg∙K")
                print(f"Lf = {Lf} J/kg")
                print(f"S_ice = {S_ice} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS_water△T - mLf + mS_ice△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_water}∙({273} - {Ti}) - {m}∙{Lf} + {m}∙{S_ice}∙({Tf} - {273})")
                res = m*S_water*(273-Ti) - m*Lf + m*S_ice*(Tf - 273)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Released)\n")

            elif Ti>373 and Tf<273: # Steam to Ice
                print(f"S_steam = {S_steam} J/kg∙K")
                print(f"Lv = {Lv} J/kg")
                print(f"S_water = {S_water} J/kg∙K")
                print(f"Lf = {Lf} J/kg")
                print(f"S_ice = {S_ice} J/kg∙K")
                print("\n📐 Formula\n")
                print("Q = mS_steam△T - mLv + mS_water△T - mLf + mS_ice△T")
                print("\n🔄️ Substitution\n")
                print(f"Q = {m}∙{S_steam}∙({373}-{Ti}) - {m}∙{Lv} + {m}∙{S_water}∙({273} - {373}) - {m}∙{Lf} + {m}∙{S_ice}∙({Tf} - {273})")
                res = m*S_steam*(373-Ti) - m*Lv + m*S_water*(273-373) - m*Lf + m*S_ice*(Tf-273)
                print("\n📄 Result\n")
                print(f"Q = {res} J (Heat Released)\n")
        return res
    @staticmethod
    def Rate_of_flow_of_Heat(q_expr,var,eval=None):
        print("\n📝 Given\n")
        print(f"Q(t) = {q_expr}")
        print("\n📐 Formula\n")
        print("H = dQ/dt")
        print("\n🔄️ Substitution\n")
        print(f"H = d({q_expr}) / dt")
        res = diff(q_expr,var)
        if eval is not None:
            print(f"At t = {eval}")
            res1 = res.subs(var,eval)
            print("\n📄 Result\n")
            print(f"H = {res1} W")
            return res1
        else:
            print("\n📄 Result\n")
            print(f"H = {res} W")
            return res

    Thermal_Conductivity = Formula(
        Eq(H , K*A*delta_T/x),
        {"H" : H , "K" : K , "A" : A , "delta_T" : delta_T , "x" : x},
        {"H" : "W" , "K" : "W/m∙K" , "A" : "m²" , "delta_T" : "K", "x" : "m"}
    )
    Thermal_Resistance = Formula(
        Eq(R , x/(K*A)),
        {"R" : R , "K" : K , "A" : A , "x" : x},
        {"R" : "K/W" , "K" : "W/m∙K" , "A" : "m²" , "x" : "m"}
    )
    Thermal_Resistance_series = Formula(
        Eq(Rs , R1+R2),
        {"Rs" : Rs , "R1" : R1 , "R2" : R2},
        {"Rs" : "K/W" , "R1" : "K/W" , "R2" : "K/W"}
    )
    Thermal_Resistance_Parallel = Formula(
        Eq(Rp , R1*R2/(R1+R2)),
        {"Rp" : Rp , "R1" : R1 , "R2" : R2},
        {"Rp" : "K/W" , "R1" : "K/W" , "R2" : "K/W"}
    )
    Two_Points_of_diff_length_Temp_at_Junction = Formula(
        Eq(T , (K1*T1*L2 + K2*T2*L1)/(L1*K2 + L2*K1)),
        {"T" : T , "T1" : T1 , "T2" : T2 , "K1" : K1 , "K2" : K2 , "L1" : L1 , "L2" : L2},
        {"T" : "K" , "T1" : "K" , "T2" : "K" , "K1" : "W/m∙K" , "K2" : "W/m∙K" , "L1" : "m" , "L2" : "m"}
    )
    Thermal_Resistance_of_Sphere_inner_outer_radii_a_b = Formula(
        Eq(R , (b-a)/(4*sp.pi*K*a*b)),
        {"R" : R , "K" : K , "a" : a , "b" : b},
        {"R" : "K/W" , "K" : "W/m∙K" , "a" : "m" , "b" : "m"}
    )
    Thermal_Resistance_of_cylinder_inner_outer_radii_a_b = Formula(
        Eq(R , sp.log(b/a)/((2*sp.pi*x*K))),
        {"R" : R , "K" : K , "a" : a , "b" : b , "x" : x},
        {"R" : "K/W" , "K" : "W/m∙K" , "a" : "m" , "b" : "m" , "x" : "m"}
    )
    Absorptivity = Formula(
        Eq(Ab , E_Ab/E_in),
        {"Ab" : Ab , "E_Ab" : E_Ab , "E_in" : E_in},
        {"Ab" : "" , "E_Ab" : "J" , "E_in" : "J"}
    )
    Emissivity = Formula(
        Eq(Em , E_Em/E_Black),
        {"Em" : Em , "E_Em" : E_Em , "E_Black" : E_Black},
        {"Em" : "" , "E_Em" : "J" , "E_Black" : "J"}
    )
    Stefan_law = Formula(
        [Eq(Hin , sigma*A*(Ts**4)*Ab) , Eq(Hout , sigma*A*(Tb**4)*Em) , Eq(Hnet , sigma*A*(Em*Tb**4 - Ab*Ts**4))],
        {"Hin" : Hin , "sigma" : sigma , "A" : A , "Ts" : Ts , "Tb" : Tb , "Hout" : Hout , "Ab" : Ab , "Em" : Em , "Hnet" : Hnet},
        {"Hin" :"W" , "sigma" : "W/(m²∙K⁴)" , "A" : "m²" , "Ts" : "K" , "Tb" : "K" , "Hout" : "W" , "Ab" : "" , "Em" : "" , "Hnet" : "W"},
    )
    Cooling_Rate_Stefan = Formula(
        Eq(R_c , (Em * sigma * A * (Tb**4 - Ts**4)) / (m * S)),
        {"R_c" : R_c , "Em" : Em , "sigma" : sigma , "A" : A , "Tb" : Tb , "Ts" : Ts , "m" : m , "S" : S},
        {"R_c" : "K/s" , "Em" : "" , "sigma" : "W/(m²∙K⁴)" , "A" : "m²" , "Tb" : "K" , "Ts" : "K" , "m" : "kg" , "S" : "J/(kg∙K)"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Thermal Properties of Matter - CHAIN OPTIMIZED.
        Formulas are broken down into intermediate variables for maximum auto-chaining.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (T_C, T_F, T_K, Lf, Lo, delta_T, alpha, Af, Ao, Vf, Vo, F, Y, A, 
         rho_f, rho_o, Tf, Ti, Time_f, Time_i, nf, no, df, do, omegaf, 
         omegao, Io, If, Ro, Rf, M, alpha_c, alpha_L, alpha_x, alpha_y, 
         alpha_z, beta, gamma, alpha_eff, L1, L2, alpha1, alpha2, R, d, Q, 
         m, S, L, C, Lf_latent, Lv, T1, T2, H, K, x, Rs, Rp, R1, R2, T, 
         K1, K2, b, a, Ab, Em, E_Ab, E_Em, E_in, E_Black, sigma, Ts, Tb, 
         Hin, Hout, Hnet, R_c) = symbols(
            "T_C T_F T_K Lf Lo delta_T alpha Af Ao Vf Vo F Y A "
            "rho_f rho_o Tf Ti Time_f Time_i nf no df do omegaf "
            "omegao Io If Ro Rf M alpha_c alpha_L alpha_x alpha_y "
            "alpha_z beta gamma alpha_eff L1 L2 alpha1 alpha2 R d Q "
            "m S L C Lf_latent Lv T1 T2 H K x Rs Rp R1 R2 T "
            "K1 K2 b a Ab Em E_Ab E_Em E_in E_Black sigma Ts Tb "
            "Hin Hout Hnet R_c"
        )

        # ── Formulas Dictionary (CHAIN OPTIMIZED) ──────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── TEMPERATURE CONVERSION ──────────────────────────────
            # ════════════════════════════════════════════════════════

            "Diff_in_temp"
            : Eq(delta_T, Tf - Ti),

            "Temp_in_C"
            : Eq(T_C, sp.Rational(5, 9) * (T_F - 32)),

            "Temp_in_K"
            : Eq(T_K, T_C + 273.15),

            # ════════════════════════════════════════════════════════
            # ── THERMAL EXPANSION ──────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Linear_Expansion"
            : Eq(Lf, Lo * (1 + alpha * delta_T)),

            "Areal_Expansion"
            : Eq(Af, Ao * (1 + 2 * alpha * delta_T)),

            "Volumetric_Expansion"
            : Eq(Vf, Vo * (1 + 3 * alpha * delta_T)),

            "Thermal_Stress"
            : Eq(F, Y * A * alpha * delta_T),

            "Variation_of_densities_wrt_temp"
            : Eq(rho_f, rho_o * (1 - 3 * alpha * delta_T)),

            "Variation_of_Time_Period_wrt_temp"
            : Eq(Time_f, Time_i * (1 + sp.Rational(1, 2) * alpha * delta_T)),

            # ════════════════════════════════════════════════════════
            # ── EXPANSION OF SCALE & BIMETALLIC ────────────────────
            # ════════════════════════════════════════════════════════

            "Expansion_of_metallic_scale_nf"
            : Eq(nf, no * (1 - alpha * delta_T)),

            "Expansion_of_metallic_scale_df"
            : Eq(df, do * (1 + alpha * delta_T)),

            "Heating_Rotating_Ang_Mom"
            : Eq(Io * omegao, If * omegaf),

            "Heating_Rotating_Io"
            : Eq(Io, M * Ro**2),

            "Heating_Rotating_If"
            : Eq(If, M * Rf**2),

            "Heating_Rotating_omegaf"
            : Eq(omegaf, omegao * (1 - 2 * alpha * delta_T)),

            "Heating_Rotating_Rf"
            : Eq(Rf, Ro * (1 + alpha * delta_T)),

            # ════════════════════════════════════════════════════════
            # ── ISOTROPIC & ANISOTROPIC ────────────────────────────
            # ════════════════════════════════════════════════════════

            "Beta_gamma_Anisotropic_beta"
            : Eq(beta, alpha_x + alpha_y),

            "Beta_gamma_Anisotropic_gamma"
            : Eq(gamma, alpha_x + alpha_y + alpha_z),

            "Beta_gamma_Isotropic_beta"
            : Eq(beta, 2 * alpha),

            "Beta_gamma_Isotropic_gamma"
            : Eq(gamma, 3 * alpha),

            # ════════════════════════════════════════════════════════
            # ── COMPOUND RODS ──────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Two_Wires_end_to_end_alpha_eff"
            : Eq(alpha_eff, (L1 * alpha1 + L2 * alpha2) / (L1 + L2)),

            "Two_Wires_end_to_end_length"
            : Eq(L1 * (1 + alpha1 * delta_T) + L2 * (1 + alpha2 * delta_T), 
                 (L1 + L2) * (1 + alpha_eff * delta_T)),

            "Two_Wires_side_by_side_R"
            : Eq(R, (2 * d + (alpha1 + alpha2) * delta_T * d) / (2 * delta_T * (alpha2 - alpha1))),

            # ════════════════════════════════════════════════════════
            # ── CALORIMETRY & HEAT ─────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Heat_in_Temp_change"
            : Eq(Q, m * S * delta_T),

            "Heat_in_latent_heat"
            : Eq(Q, m * L),

            "Heat_in_Heat_Capacity"
            : Eq(Q, C * delta_T),

            # ════════════════════════════════════════════════════════
            # ── HEAT TRANSFER (CONDUCTION) ─────────────────────────
            # ════════════════════════════════════════════════════════

            "Thermal_Conductivity"
            : Eq(H, K * A * delta_T / x),

            "Thermal_Resistance"
            : Eq(R, x / (K * A)),

            "Thermal_Resistance_series"
            : Eq(Rs, R1 + R2),

            "Thermal_Resistance_Parallel"
            : Eq(Rp, R1 * R2 / (R1 + R2)),

            "Junction_Temp_Series_Slabs"
            : Eq(T, (K1 * T1 * L2 + K2 * T2 * L1) / (L1 * K2 + L2 * K1)),

            "Thermal_Resistance_Sphere"
            : Eq(R, (b - a) / (4 * sp.pi * K * a * b)),

            "Thermal_Resistance_Cylinder"
            : Eq(R, sp.log(b / a) / (2 * sp.pi * x * K)),

            # ════════════════════════════════════════════════════════
            # ── RADIATION (STEFAN-BOLTZMANN) ───────────────────────
            # ════════════════════════════════════════════════════════

            "Absorptivity"
            : Eq(Ab, E_Ab / E_in),

            "Emissivity"
            : Eq(Em, E_Em / E_Black),

            "Stefan_law_Hin"
            : Eq(Hin, sigma * A * Ts**4 * Ab),

            "Stefan_law_Hout"
            : Eq(Hout, sigma * A * Tb**4 * Em),

            "Stefan_law_Hnet"
            : Eq(Hnet, sigma * A * (Em * Tb**4 - Ab * Ts**4)),

            # Chained: Hnet = Hout - Hin
            "Stefan_law_Hnet_diff"
            : Eq(Hnet, Hout - Hin),

            "Cooling_Rate_Stefan"
            : Eq(R_c, (Em * sigma * A * (Tb**4 - Ts**4)) / (m * S)),

            # Chained: Hnet = m * S * R_c
            "Cooling_Rate_from_Hnet"
            : Eq(Hnet, m * S * R_c),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "T_C"       : "°C",
            "T_F"       : "°F",
            "T_K"       : "K",
            "Lf"        : "m",
            "Lo"        : "m",
            "delta_T"   : "K",
            "alpha"     : "K⁻¹",
            "Af"        : "m²",
            "Ao"        : "m²",
            "Vf"        : "m³",
            "Vo"        : "m³",
            "F"         : "N",
            "Y"         : "N/m²",
            "A"         : "m²",
            "rho_f"     : "kg/m³",
            "rho_o"     : "kg/m³",
            "Tf"        : "K",
            "Ti"        : "K",
            "Time_f"    : "s",
            "Time_i"    : "s",
            "nf"        : "",
            "no"        : "",
            "df"        : "m",
            "do"        : "m",
            "omegaf"    : "rad/s",
            "omegao"    : "rad/s",
            "Io"        : "kg∙m²",
            "If"        : "kg∙m²",
            "Ro"        : "m",
            "Rf"        : "m",
            "M"         : "kg",
            "alpha_c"   : "K⁻¹",
            "alpha_L"   : "K⁻¹",
            "alpha_x"   : "K⁻¹",
            "alpha_y"   : "K⁻¹",
            "alpha_z"   : "K⁻¹",
            "beta"      : "K⁻¹",
            "gamma"     : "K⁻¹",
            "alpha_eff" : "K⁻¹",
            "L1"        : "m",
            "L2"        : "m",
            "alpha1"    : "K⁻¹",
            "alpha2"    : "K⁻¹",
            "R"         : "K/W",
            "d"         : "m",
            "Q"         : "J",
            "m"         : "kg",
            "S"         : "J/(kg∙K)",
            "L"         : "J/kg",
            "C"         : "J/K",
            "Lf_latent" : "J/kg",
            "Lv"        : "J/kg",
            "T1"        : "K",
            "T2"        : "K",
            "H"         : "W",
            "K"         : "W/(m∙K)",
            "x"         : "m",
            "Rs"        : "K/W",
            "Rp"        : "K/W",
            "R1"        : "K/W",
            "R2"        : "K/W",
            "T"         : "K",
            "K1"        : "W/(m∙K)",
            "K2"        : "W/(m∙K)",
            "b"         : "m",
            "a"         : "m",
            "Ab"        : "",
            "Em"        : "",
            "E_Ab"      : "J",
            "E_Em"      : "J",
            "E_in"      : "J",
            "E_Black"   : "J",
            "sigma"     : "W/(m²∙K⁴)",
            "Ts"        : "K",
            "Tb"        : "K",
            "Hin"       : "W",
            "Hout"      : "W",
            "Hnet"      : "W",
            "R_c"       : "K/s",
        }

        return SmartSolver.solve(formulas, known, find, units)
