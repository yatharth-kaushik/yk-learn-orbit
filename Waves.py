import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector
import math

class Waves:
    A,f,T,lamda,v,omega,t,k,x,phi,del_x,y,del_phi,mu,Tension,m,l,Y,B,rho,P,B_iso,B_adia,vs,F,Area,gamma,R,Temp,M_wt,Stress,M,dist_x,g,t_top,t_t,Power,Intensity,Loudness,Intensity_o,del_P,P_atm,P_max,A_reflected,A_transmitted,v1,v2,Ai,P_ref_ratio,P_trans_ratio,yR,d_adj_node,d_adj_antinode,d_adj_node_antinode,A_node,A_antinode,vmax_standing_wave,fn,n = symbols("A f T lamda v omega t k x phi del_x y del_phi mu Tension m l Y B rho P B_iso B_adia vs F Area gamma R Temp M_wt Stress M dist_x g t_top t_t Power Intensity Loudness Intensity_o del_P P_atm P_max A_reflected A_transmitted v1 v2 Ai P_ref_ratio P_trans_ratio yR d_adj_node d_adj_antinode d_adj_node_antinode A_node A_antinode vmax_standing_wave fn n")
    frequency = Formula(
        Eq(f , 1/T),
        {"f" : f , "T" : T},
        {"f" : "Hz" , "T" : "s"}
    )
    velocity_of_wave = Formula(
        Eq(v,lamda*f),
        {"v" : v , "lamda" : lamda , "f" : f},
        {"v" : "m/s" , "lamda" : "m" , "f" : "Hz"}
    )
    Eqn_of_Travelling_wave_in_positive_x_dirn = Formula(
        Eq(y , A*sp.sin(omega*t - k*x)),
        {"y" : y , "A" : A , "omega" : omega , "t" : t , "k" : k , "x" : x},
        {"y" : "m" , "A" : "m" , "omega" : "rad/s" , "t" : "s" , "k" : "rad/m" , "x" : "m"}
    )
    Eqn_of_Travelling_wave_in_negative_x_dirn = Formula(
        Eq(y , A*sp.sin(omega*t + k*x)),
        {"y" : y , "A" : A , "omega" : omega , "t" : t , "k" : k , "x" : x},
        {"y" : "m" , "A" : "m" , "omega" : "rad/s" , "t" : "s" , "k" : "rad/m" , "x" : "m"}
    )
    Angular_Freq_in_f = Formula(
        Eq(omega , 2*sp.pi*f),
        {"omega" : omega , "f" : f},
        {"omega" : "rad/s" , "f" : "Hz"}
    )
    Angular_Freq_in_T = Formula(
        Eq(omega , 2*sp.pi/T),
        {"omega" : omega , "T" : T},
        {"omega" : "rad/s" , "T" : "s"}
    )
    Wave_number = Formula(
        Eq(k , 2*sp.pi/lamda),
        {"k" : k , "lamda" : lamda},
        {"k" : "rad/m" , "lamda" : "m"}
    )
    Phase_diff = Formula(
        Eq(del_phi , k*del_x),
        {"del_phi" : del_phi , "k" : k , "del_x" : del_x},
        {"del_phi" : "rad" , "k" : "rad/m" , "del_x" : "m"}
    )
    velocity_of_wave_travelling_wave_in_omega = Formula(
        Eq(v , omega/k),
        {"v" : v , "omega" : omega , "k" : k},
        {"v" : "m/s" , "omega" : "rad/s" , "k" : "rad/m"}
    )
    Mass_Per_UNit_Length = Formula(
        Eq(mu , m/l),
        {"mu" : mu , "m" : m , "l" : l},
        {"mu" : "kg/m" , "m" : "kg" , "l" : "m"}
    )
    
    # ✅ FIXED: Split into two formulas for better chaining
    Transverse_wave_v = Formula(
        Eq(v , sp.sqrt(Tension/mu)),
        {"v" : v , "Tension" : Tension , "mu" : mu},
        {"v" : "m/s" , "Tension" : "N" , "mu" : "kg/m"}
    )
    Transverse_wave_omega_k = Formula(
        Eq(v , omega/k), # The solver will automatically chain this with the one above!
        {"v" : v , "omega" : omega , "k" : k},
        {"v" : "m/s" , "omega" : "rad/s" , "k" : "rad/m"}
    )

    # ✅ FIXED: Replaced incorrect Modulus formulas with correct Stress formula
    Stress = Formula(
        Eq(Stress , F/Area),
        {"Stress" : Stress , "F" : F , "Area" : Area},
        {"Stress" : "Pa" , "F" : "N" , "Area" : "m²"}
    )
    
    Pressure = Formula(
        Eq(P,F/Area),
        {"P" : P , "F" : F , "Area" : Area},
        {"P" : "Pa" , "F" : "N" , "Area" : "m²"}
    )
    Velocity_of_Sound_wave_Longitudnal_wave_solid = Formula(
        Eq(vs , sp.sqrt(Y/rho)),
        {"vs" : vs , "Y" : Y , "rho" : rho},
        {"vs" : "m/s" , "Y" : "Pa" , "rho" : "kg/m³"}
    )
    Velocity_of_Sound_wave_Longitudnal_wave_liq_gas = Formula(
        Eq(vs , sp.sqrt(B/rho)),
        {"vs" : vs , "B" : B , "rho" : rho},
        {"vs" : "m/s" , "B" : "Pa" , "rho" : "kg/m³"}
    )
    bulk_modulus_isothermal = Formula(
        Eq(B_iso , P),
        {"B_iso" : B_iso , "P" : P},
        {"B_iso" : "Pa" , "P" : "Pa"}
    )
    bulk_modulus_adiabatic = Formula(
        Eq(B_adia , gamma*P),
        {"B_adia" : B_adia , "P" : P , "gamma" : gamma},
        {"B_adia" : "Pa" , "P" : "Pa" , "gamma" : ""}
    )
    Velocity_of_Sound_wave_Longitudnal_wave_liq_gas_newton = Formula(
        Eq(vs , sp.sqrt(B_iso/rho)),
        {"vs" : vs , "B_iso" : B_iso , "rho" : rho},
        {"vs" : "m/s" , "B_iso" : "Pa" , "rho" : "kg/m³"}
    )
    Velocity_of_Sound_wave_Longitudnal_wave_liq_gas_laplace = Formula(
        Eq(vs , sp.sqrt(B_adia/rho)),
        {"vs" : vs , "B_adia" : B_adia , "rho" : rho},
        {"vs" : "m/s" , "B_adia" : "Pa" , "rho" : "kg/m³"}
    )
    
    # ✅ FIXED: Removed duplicate "P", and added the missing Units dictionary!
    Velocity_of_Sound_wave_gases_P = Formula(
        Eq(vs , sp.sqrt(gamma*P/rho)),
        {"vs" : vs , "gamma" : gamma , "P" : P , "rho" : rho},
        {"vs" : "m/s" , "gamma" : "" , "P" : "Pa" , "rho" : "kg/m³"}
    )
    Velocity_of_Sound_wave_gases_Temp = Formula(
        Eq(vs , sp.sqrt(gamma*R*Temp/M_wt)),
        {"vs" : vs , "gamma" : gamma , "R" : R , "Temp" : Temp , "M_wt" : M_wt},
        {"vs" : "m/s" , "gamma" : "" , "R" : "J/(mol∙K)" , "Temp" : "K" , "M_wt" : "kg/mol"}
    )
    Wave_in_heavy_rope = Formula(
        [Eq(Tension , M*dist_x*g/l),Eq(v , sp.sqrt(dist_x*g)) , Eq(t_top , 2*sp.sqrt(l/g)) , Eq(t_t , 4*sp.sqrt(l/g))],
        {"Tension" : Tension , "M" : M , "dist_x" : dist_x , "l" : l , "g" : g , "v" : v , "t_top" : t_top , "t_t" :t_t},
        {"Tension" : "N" , "M" : "kg" , "dist_x" : "m" , "l" : "m" , "g" : "m/s²" , "v" : "m/s" , "t_top" : "s" , "t_t" : "s"}
    )
    Power_Intensity_of_Wave = Formula(
        [Eq(Power , 2*(sp.pi**2)*(f**2)*rho*Area*v*(A**2)) , Eq(Intensity , 2*(sp.pi**2)*(f**2)*rho*v*(A**2)) , Eq(Power , Intensity*Area)],
        {"Power" : Power , "f" : f , "Area" : Area , "rho" : rho , "v" : v , "A" : A , "Intensity" : Intensity},
        {"Power" : "W" , "f" : "s⁻¹" , "Area" : "m²" , "rho" : "kg/m³" , "v" : "m/s" , "A" : "m" , "Intensity" : "W/m²"}
    )
    Loudness = Formula(
        Eq(Loudness , 10 * sp.log(Intensity/Intensity_o , 10)) , 
        {"Loudness" : Loudness , "Intensity" : Intensity , "Intensity_o" : Intensity_o},
        {"Loudness" : "dB" , "Intensity" : "W/m²" , "Intensity_o" : "W/m²"}
    )
    Pressure_wave_Equation = Formula(
        Eq(del_P , B*A*k*sp.cos(omega*t - k*x)),
        {"del_P" : del_P , "B" : B , "A" : A , "k" : k , "x" : x , "omega" : omega , "t" : t},
        {"del_P" : "Pa" , "B" : "N/m²" , "A" : "m" , "k" : "rad/m" , "x" : "m" , "omega" : "rad/s" , "t" : "s"}
    )
    Compression = Formula(
        Eq(del_P , P_atm + B*A*k),
        {"del_P" : del_P , "P_atm" : P_atm , "B" : B , "A" : A , "k" : k},
        {"del_P" : "Pa" , "P_atm" : "Pa" , "B" : "N/m²" , "A" : "m" , "k" : "rad/m"}
    )
    Rarefraction = Formula(
        Eq(del_P , P_atm - B*A*k),
        {"del_P" : del_P , "P_atm" : P_atm , "B" : B , "A" : A , "k" : k},
        {"del_P" : "Pa" , "P_atm" : "Pa" , "B" : "N/m²" , "A" : "m" , "k" : "rad/m"}
    )
    Max_Pressure = Formula(
        Eq(P_max , B*A*k),
        {"P_max" : P_max , "B" : B , "A" : A , "k" : k},
        {"P_max" : "Pa" , "B" : "N/m²" , "A" : "m" , "k" : "rad/m"}
    )
    Reflection_of_Wave = Formula(
        [Eq(A_transmitted , 2*v2*Ai/(v1+v2)) , Eq(A_reflected , ((v2-v1)*Ai)/(v1+v2))],
        {"A_transmitted" : A_transmitted , "A_reflected" : A_reflected , "Ai" : Ai , "v1" : v1 , "v2" : v2},
        {"A_transmitted" : "m" , "A_reflected" : "m" , "Ai" : "m" , "v1" : "m/s" , "v2" : "m/s"}
    )
    Power_reflected_ratio = Formula(
        Eq(P_ref_ratio , ((v1 - v2)/(v1 + v2))**2),
        {"P_ref_ratio" : P_ref_ratio , "v1" : v1 , "v2" : v2},
        {"P_ref_ratio" : "" , "v1" : "m/s" , "v2" : "m/s"}
    )
    Power_transmitted_ratio = Formula(
        Eq(P_trans_ratio , (4*v1*v2)/((v1 + v2)**2)),
        {"P_trans_ratio" : P_trans_ratio , "v1" : v1 , "v2" : v2},
        {"P_trans_ratio" : "" , "v1" : "m/s" , "v2" : "m/s"}
    )
    Standing_wave = Formula(
        Eq(yR , 2*A*sp.sin(k*x)*sp.cos(omega*t)),
        {"yR" : yR , "A" : A , "k" : k , "x" : x , "omega" : omega , "t" : t},
        {"yR" : "m" , "A" : "m" , "k" : "rad/m" , "x" : "m" , "omega" : "rad/s" , "t" : "s"}
    )
    Dist_btw_two_adj_node = Formula(
        Eq(d_adj_node , lamda/2),
        {"d_adj_node" : d_adj_node , "lamda" : lamda},
        {"d_adj_node" : "m" , "lamda" : "m"}
    )
    Dist_btw_two_adj_antinode = Formula(
        Eq(d_adj_antinode , lamda/2),
        {"d_adj_antinode" : d_adj_antinode , "lamda" : lamda},
        {"d_adj_antinode" : "m" , "lamda" : "m"}
    )
    Dist_btw_two_adj_node_antinode = Formula(
        Eq(d_adj_node_antinode , lamda/4),
        {"d_adj_node_antinode" : d_adj_node_antinode , "lamda" : lamda},
        {"d_adj_node_antinode" : "m" , "lamda" : "m"}
    )
    Amplitude_of_Node = Formula(
        Eq(A_node , 0),
        {"A_node" : A_node},
        {"A_node" : "m"}
    )
    Amplitude_of_antinode = Formula(
        Eq(A_antinode , 2*A),
        {"A_antinode" : A_antinode , "A" : A},
        {"A_antinode" : "m" , "A" : "m"}
    )
    Max_Velocity_Standing_wave = Formula(
        Eq(vmax_standing_wave , 2*A*omega),
        {"vmax_standing_wave" : vmax_standing_wave , "A" : A , "omega" : omega},
        {"vmax_standing_wave" : "m/s" , "A" : "m" , "omega" : "rad/s"}
    )
    Standing_wave_in_wire_closed_both_end_nth_harmonic = Formula(
        Eq(fn , n*sp.sqrt(Tension/mu)/(2*l)),
        {"fn" : fn , "n" : n , "Tension" : Tension , "mu" : mu , "l" : l},
        {"fn" : "s⁻¹" , "n" : "" , "Tension" : "N" , "mu" : "kg/m" , "l" : "m"}
    )
    Standing_wave_in_wire_open_one_end_nth_overtone = Formula(
        Eq(fn , n*sp.sqrt(Tension/mu)/(4*l)),
        {"fn" : fn , "n" : n , "Tension" : Tension , "mu" : mu , "l" : l},
        {"fn" : "s⁻¹" , "n" : "" , "Tension" : "N" , "mu" : "kg/m" , "l" : "m"}
    )
    Open_Organ_Pipes_nth_Harmonic = Formula(
        Eq(fn , n*sp.sqrt(gamma*R*Temp/M_wt)/(2*l)),
        {"fn" : fn , "n" : n , "gamma" : gamma , "R" : R , "Temp" : Temp , "M_wt" : M_wt , "l" : l},
        {"fn" : "s⁻¹" , "n" : "" , "gamma" : "" , "R" : "J/(mol∙K)" , "Temp" : "K" , "M_wt" : "kg/mol" , "l" : "m"}
    )
    Closed_Organ_Pipes_open_at_one_end_nth_Harmonic = Formula(
        Eq(fn , n*sp.sqrt(gamma*R*Temp/M_wt)/(4*l)),
        {"fn" : fn , "n" : n , "gamma" : gamma , "R" : R , "Temp" : Temp , "M_wt" : M_wt , "l" : l},
        {"fn" : "s⁻¹" , "n" : "" , "gamma" : "" , "R" : "J/(mol∙K)" , "Temp" : "K" , "M_wt" : "kg/mol" , "l" : "m"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Waves - CHAIN OPTIMIZED.
        Formulas are broken down into intermediate variables for maximum auto-chaining.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (A, f, T, lamda, v, omega, t, k, x, phi, del_x, y, del_phi, mu, Tension, 
         m, l, Y, B, rho, P, B_iso, B_adia, vs, F, Area, gamma, R, Temp, M_wt, 
         Stress, M, dist_x, g, t_top, t_t, Power, Intensity, Loudness, Intensity_o, 
         del_P, P_atm, P_max, A_reflected, A_transmitted, v1, v2, Ai, P_ref_ratio, 
         P_trans_ratio, yR, d_adj_node, d_adj_antinode, d_adj_node_antinode, 
         A_node, A_antinode, vmax_standing_wave, fn, n) = symbols(
            "A f T lamda v omega t k x phi del_x y del_phi mu Tension "
            "m l Y B rho P B_iso B_adia vs F Area gamma R Temp M_wt "
            "Stress M dist_x g t_top t_t Power Intensity Loudness Intensity_o "
            "del_P P_atm P_max A_reflected A_transmitted v1 v2 Ai P_ref_ratio "
            "P_trans_ratio yR d_adj_node d_adj_antinode d_adj_node_antinode "
            "A_node A_antinode vmax_standing_wave fn n"
        )

        # ── Formulas Dictionary (CHAIN OPTIMIZED) ──────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── BASIC WAVE KINEMATICS ──────────────────────────────
            # ════════════════════════════════════════════════════════

            "frequency" 
            : Eq(f, 1/T),
            
            "velocity_of_wave" 
            : Eq(v, lamda*f),
            
            "Travelling_wave_positive_x" 
            : Eq(y, A*sp.sin(omega*t - k*x)),
            
            "Travelling_wave_negative_x" 
            : Eq(y, A*sp.sin(omega*t + k*x)),
            
            "Angular_Freq_in_f" 
            : Eq(omega, 2*sp.pi*f),
            
            "Angular_Freq_in_T" 
            : Eq(omega, 2*sp.pi/T),
            
            "Wave_number" 
            : Eq(k, 2*sp.pi/lamda),
            
            "Phase_diff" 
            : Eq(del_phi, k*del_x),
            
            "velocity_of_wave_omega_k" 
            : Eq(v, omega/k),

            # ════════════════════════════════════════════════════════
            # ── TRANSVERSE WAVES (STRINGS) ─────────────────────────
            # ════════════════════════════════════════════════════════

            "Mass_Per_UNit_Length" 
            : Eq(mu, m/l),
            
            "Transverse_wave_v" 
            : Eq(v, sp.sqrt(Tension/mu)),

            # ════════════════════════════════════════════════════════
            # ── LONGITUDINAL WAVES (SOLIDS, LIQUIDS, GASES) ───────
            # ════════════════════════════════════════════════════════

            "Stress" 
            : Eq(Stress, F/Area),
            
            "Pressure" 
            : Eq(P, F/Area),
            
            "Longitudnal_wave_solid" 
            : Eq(vs, sp.sqrt(Y/rho)),
            
            "Longitudnal_wave_liq_gas" 
            : Eq(vs, sp.sqrt(B/rho)),
            
            "B_iso" 
            : Eq(B_iso, P),
            
            "B_adia" 
            : Eq(B_adia, gamma*P),
            
            "Longitudnal_wave_liq_gas_newton" 
            : Eq(vs, sp.sqrt(B_iso/rho)),
            
            "Longitudnal_wave_liq_gas_laplace" 
            : Eq(vs, sp.sqrt(B_adia/rho)),
            
            "Sound_wave_gases_P" 
            : Eq(vs, sp.sqrt(gamma*P/rho)),
            
            "Sound_wave_gases_Temp" 
            : Eq(vs, sp.sqrt(gamma*R*Temp/M_wt)),

            # ════════════════════════════════════════════════════════
            # ── HEAVY ROPE ─────────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Heavy_rope_Tension" 
            : Eq(Tension, M*dist_x*g/l),
            
            "Heavy_rope_Velocity" 
            : Eq(v, sp.sqrt(dist_x*g)),
            
            "Heavy_rope_Time_to_top" 
            : Eq(t_top, 2*sp.sqrt(l/g)),
            
            "Heavy_rope_Time_total" 
            : Eq(t_t, 4*sp.sqrt(l/g)),

            # ════════════════════════════════════════════════════════
            # ── POWER & INTENSITY ──────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Wave_Power" 
            : Eq(Power, 2*(sp.pi**2)*(f**2)*rho*Area*v*(A**2)),
            
            "Wave_Intensity" 
            : Eq(Intensity, 2*(sp.pi**2)*(f**2)*rho*v*(A**2)),
            
            "Power_from_Intensity" 
            : Eq(Power, Intensity*Area),
            
            "Loudness" 
            : Eq(Loudness, 10 * sp.log(Intensity/Intensity_o, 10)),

            # ════════════════════════════════════════════════════════
            # ── PRESSURE WAVE ──────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Pressure_wave_Equation" 
            : Eq(del_P, B*A*k*sp.cos(omega*t - k*x)),
            
            "Compression" 
            : Eq(del_P, P_atm + B*A*k),
            
            "Rarefraction" 
            : Eq(del_P, P_atm - B*A*k),
            
            "Max_Pressure" 
            : Eq(P_max, B*A*k),

            # ════════════════════════════════════════════════════════
            # ── REFLECTION & TRANSMISSION ──────────────────────────
            # ════════════════════════════════════════════════════════

            "Wave_Transmitted_Amplitude" 
            : Eq(A_transmitted, 2*v2*Ai/(v1+v2)),
            
            "Wave_Reflected_Amplitude" 
            : Eq(A_reflected, ((v2-v1)*Ai)/(v1+v2)),
            
            "Power_reflected_ratio" 
            : Eq(P_ref_ratio, ((v1 - v2)/(v1 + v2))**2),
            
            "Power_transmitted_ratio" 
            : Eq(P_trans_ratio, (4*v1*v2)/((v1 + v2)**2)),

            # ════════════════════════════════════════════════════════
            # ── STANDING WAVES ─────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Standing_wave" 
            : Eq(yR, 2*A*sp.sin(k*x)*sp.cos(omega*t)),
            
            "Dist_btw_two_adj_node" 
            : Eq(d_adj_node, lamda/2),
            
            "Dist_btw_two_adj_antinode" 
            : Eq(d_adj_antinode, lamda/2),
            
            "Dist_btw_two_adj_node_antinode" 
            : Eq(d_adj_node_antinode, lamda/4),
            
            "Amplitude_of_Node" 
            : Eq(A_node, 0),
            
            "Amplitude_of_antinode" 
            : Eq(A_antinode, 2*A),
            
            "Max_Velocity_Standing_wave" 
            : Eq(vmax_standing_wave, 2*A*omega),
            
            "Wire_both_ends_harmonic" 
            : Eq(fn, n*sp.sqrt(Tension/mu)/(2*l)),
            
            "Wire_one_end_harmonic" 
            : Eq(fn, n*sp.sqrt(Tension/mu)/(4*l)),
            
            # ✅ FIXED: Changed 'Y' to 'gamma' for gas formulas
            "Open_Organ_Pipes_Harmonic" 
            : Eq(fn, n*sp.sqrt(gamma*R*Temp/M_wt)/(2*l)),
            
            "Closed_Organ_Pipes_Harmonic" 
            : Eq(fn, n*sp.sqrt(gamma*R*Temp/M_wt)/(4*l)),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "A" : "m",
            "f" : "Hz",
            "T" : "s",
            "lamda" : "m",
            "v" : "m/s",
            "omega" : "rad/s",
            "t" : "s",
            "k" : "rad/m",
            "x" : "m",
            "phi" : "rad",
            "del_x" : "m",
            "y" : "m",
            "del_phi" : "rad",
            "mu" : "kg/m",
            "Tension" : "N",
            "m" : "kg",
            "l" : "m",
            "Y" : "Pa",
            "B" : "Pa",
            "rho" : "kg/m³",
            "P" : "Pa",
            "B_iso" : "Pa",
            "B_adia" : "Pa",
            "vs" : "m/s",
            "F" : "N",
            "Area" : "m²",
            "gamma" : "",
            "R" : "J/(mol∙K)",
            "Temp" : "K",
            "M_wt" : "kg/mol",
            "Stress" : "Pa",
            "M" : "kg",
            "dist_x" : "m",
            "g" : "m/s²",
            "t_top" : "s",
            "t_t" : "s",
            "Power" : "W",
            "Intensity" : "W/m²",
            "Loudness" : "dB",
            "Intensity_o" : "W/m²",
            "del_P" : "Pa",
            "P_atm" : "Pa",
            "P_max" : "Pa",
            "A_reflected" : "m",
            "A_transmitted" : "m",
            "v1" : "m/s",
            "v2" : "m/s",
            "Ai" : "m",
            "P_ref_ratio" : "",
            "P_trans_ratio" : "",
            "yR" : "m",
            "d_adj_node" : "m",
            "d_adj_antinode" : "m",
            "d_adj_node_antinode" : "m",
            "A_node" : "m",
            "A_antinode" : "m",
            "vmax_standing_wave" : "m/s",
            "fn" : "Hz",
            "n" : "",
        }

        return SmartSolver.solve(formulas, known, find, units)
