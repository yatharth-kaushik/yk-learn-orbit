import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector
import math
subs = "₁₂₃₄₅₆₇₈₉"
class Mechanical_Properties_of_Fluids:
    rel_den,den_body,den_water,P,F,A,rho,g,h,d,a_net,a,theta,Pavg,Ptop,Pbottom,tau,b,omega,l,y,P1,P2,x,Fh,Fv,V,W,F1,F2,A1,A2,H1,H2,FB,Bh,Bv,T,M,Vi,Vo,L,Li,Lo,mf,mwood,V_final,V_initial,V_water,geff,t,v,A1,A2,v1,v2,vefflux,Patm,rho1,rho2,Ts,r1,r2,Pi,r,Af,Ai,Se,n,delta_A,E,R,V1,V2,Vf,Pf,r = symbols("rel_den den_body den_water P F A rho g h d a_net a theta Pavg Ptop Pbottom tau b omega l y P1 P2 x Fh Fv V W F1 F2 A1 A2 H1 H2 FB Bh Bv T M Vi Vo L Li Lo mf mwood V_final V_initial V_water geff t v A1 A2 v1 v2 vefflux Patm rho1 rho2 Ts r1 r2 Pi r Af Ai Se n delta_A E R V1 V2 Vf Pf r" , positive = True)
    Relative_Density = Formula(
        Eq(rel_den,den_body/den_water),
        {"rel_den" : rel_den , "den_body" : den_body , "den_water" : den_water},
        {"rel_den" : "" , "den_body" : "kg/m³" , "den_water" : "kg/m³"}
    )
    @staticmethod
    def Density_of_mixing_of_liquids(den,m=None,V=None):
        if not den:
            raise ValueError("Density list can't be Empty")
        if m is None and V is None:
            raise ValueError("Provide component masses or volumes")
        if m is not None and len(m) != len(den):
            raise ValueError("Density and mass list length mismatch")
        if V is not None and len(V) != len(den):
            raise ValueError("Density and volume list length mismatch")
        print("📝Given\n")
        for i in range(len(den)):
            print(f"ρ{subs[i]} = {den[i]} kg/m³\n")
        if m is not None:
            for i in range(len(m)):
                print(f"m{subs[i]} = {m[i]} kg\n")
            print("📐Fomrula\n")
            n = " + ".join([f"m{subs[i]}" for i in range(len(den))])
            d = " + ".join([f"m{subs[i]} / ρ{subs[i]}" for i in range(len(den))])
            print(f"ρ = {n} / {d}\n")
            num = sum(m)
            denom = sum(m/den for m,den in zip(m,den))
            result = num/denom
            n_num = " + ".join([f"{m[i]}" for i in range(len(m))])
            d_den = " + ".join([f"({m} / {den})" for m,den in zip(m,den)])
            print(f"ρ = {n_num} / {d_den}\n")
            print(f"ρ = {num} / {denom}\n")
            print(f"📋Result")
            print(f"ρ = {result} kg/m³\n")
            return result
        elif V is not None:
            for i in range(len(V)):
                print(f"V{subs[i]} = {V[i]} m³\n")
            print("📐Fomrula\n")
            n = " + ".join([f"V{subs[i]} x ρ{subs[i]}" for i in range(len(den))])
            d = " + ".join([f"V{subs[i]}" for i in range(len(den))])
            print(f"ρ = {n} / {d}\n")
            num = sum(V)
            weighted_mass = sum(volume*density for volume,density in zip(V,den))
            result = weighted_mass/num
            n_num = " + ".join([f"{volume} x {density}" for volume,density in zip(V,den)])
            d_den = " + ".join([f"{volume}" for volume in V])
            print(f"ρ = {n_num} / {d_den}\n")
            print(f"ρ = {weighted_mass} / {num}\n")
            print(f"📋Result")
            print(f"ρ = {result} kg/m³\n")
            return result
    Pressure = Formula(
        Eq(P,F/A),
        {"P" : P , "F" : F , "A" : A},
        {"P" : "Pa" , "F" : "N" , "A" : "m²"}
    )
    Pressure_due_to_gravity = Formula(
        [Eq(P,rho*g*h),Eq(F,rho*g*h*A)],
        {"P" : P , "rho" : rho , "g" : g , "h" : h , "F" : F , "A" : A},
        {"P" : "Pa" , "h" : "m" , "rho" : "kg/m³" , "g" : "m/s²" , "F" : "N" , "A" : "m²"}
    )
    Pressure_in_liq_in_Accelerated_Frame = Formula(
        [Eq(a_net , sp.sqrt(a**2 + g**2)) , Eq(sp.tan(theta*sp.pi/180),a/g) , Eq(P , h*rho*sp.sqrt(a**2 + g**2))],
        {"a_net" : a_net , "a" : a , "g" : g , "P" : P , "rho" : rho , "theta" : theta , "h" : h},
        {"a_net" : "m/s²" , "a" : "m/s²" , "g" : "m/s²" , "P" : "Pa" , "rho" : "kg/m³" , "theta" : "deg" , "h" : "m"},
    )
    Force_on_side_wall_of_container = Formula(
        [Eq(Pavg,(Ptop+Pbottom)/2) , Eq(F , ((Ptop+Pbottom)/2)*A)],
        {"Pavg" : Pavg , "Ptop" : Ptop , "Pbottom" : Pbottom , "F" : F , "A" : A},
        {"Pavg" : "Pa" , "Ptop" : "Pa" , "Pbottom" : "Pa" , "F" : "N" , "A" : "m²"}
    )
    Torque_by_liq_on_side_wall_about_lower_edge = Formula(
        Eq(tau , (b*rho*g*h**3)/6),
        {"tau" : tau , "b" : b , "rho" : rho , "g" : g , "h" : h},
        {"tau" : "Nm" , "b" : "m" , "rho" : "kg/m³" , "g" : "m/s²" , "h" : "m"}
    )
    Pressure_inside_rotating_tube = Formula(
        Eq(P2,P1 + (rho*omega**2 * (l**2 - y**2))/2),
        {"P2" : P2 , "P1" : P1 , "rho" : rho , "omega" : omega , "l" : l , "y" : y},
        {"P2" : "Pa" , "P1" : "Pa" , "rho" : "kg/m³" , "omega" : "s⁻¹" , "l" : "m" , "y" : "m"}
    )
    @staticmethod
    def solve_Equation_of_rotated_about_central_axis(omega,g,x=None,y=None):
        print("📝Given\n")
        print(f"omega = {omega} s⁻¹")
        print(f"g = {g} m/s²")
        if x is not None:
            print(f"x = {x} m")
            print("\n🧮Equation")
            print("y = ω²x²/2g")
            print("\n🔄Substitution")
            print(f"y = {omega}² * {x}² / 2*{g}")
            res = (omega**2) * (x**2) / (2*g)
            print("\n📋Result")
            print(f"y = {omega**2} * {x**2} / {2*g}")
            print(f"y = {round(res,2)}")
            return res
        elif y is not None:
            print(f"y = {y} m")
            print("\n🧮Equation")
            print("y = ω²x²/2g")
            print("\n🔁Rearranged")
            print("x = √2gy/ω")
            print("\n🔄Substitution")
            print(f"x = √(2 * {g} * {y}) / {omega}")
            res = (math.sqrt(2*g*y))/omega
            print("\n📋Result")
            print(f"y = {math.sqrt(2*g*y)} / {omega}")
            print(f"y = {round(res,2)}")
            return res
        else:
            print("\n🧮Equation\n")
            print("y = ω²x²/2g")
            print(f"y = ({omega})² * x² / 2 * ({g})")
            res = omega**2/(2*g)
            print(f"y = {round(res,2)} x²")
            return res

    Equation_of_rotated_about_central_axis = Formula(
        Eq(y , omega**2 * x**2 / (2*g)),
        {"y" : y , "omega" : omega , "x" : x , "g" : g},
        {"y" : "m" , "omega" : "s⁻¹" , "x" : "m" , "g" : "m/s²"}
    )
    Resultant_Force_on_dam_wall = Formula(
        [Eq(Fh , h*rho*g*A/2),Eq(Fv , rho * g * V ),Eq(F , sp.sqrt((h*rho*g*A/2)**2 + (rho * g * V)**2))],
        {"Fh" : Fh , "h" : h , "rho" : rho , "g" : g , "A" : A , "V" : V , "Fv" : Fv , "F" : F},
        {"Fh" : "N" , "h" : "m" , "rho" : "kg/m³" , "g" : "m/s²" , "A" : "m²" , "V" : "m³" , "Fv" : "N" , "F" : "N"}
    )
    Work_done_in_equalising_the_levels_of_two_vessels = Formula(
        Eq(W , (rho * A * g * (H1 - H2)**2)/4),
        {"W" : W , "rho" : rho , "A" : A , "g" : g , "H1" : H1 , "H2" : H2},
        {"W" : "J" , "rho" : "kg/m³" , "A" : "m²" , "g" : "m/s²" , "H1" : "m" , "H2" : "m"}
    )
    Pascal_Law = Formula(
        Eq(F2 , F1 * A2 / A1) , 
        {"F2" : F2 , "F1" : F1 , "A2" : A2 , "A1" : A1},
        {"F2" : "N" , "F1" : "N" , "A2" : "m²" , "A1" : "m²"}
    )
    Open_tube_manometer = Formula(
        Eq(P2 , P1 + h*rho*g),
        {"P2" : P2 , "P1" : P1 , "h" : h , "rho" : rho , "g" : g},
        {"P2" : "Pa" , "P1" : "Pa" , "h" : "m" , "rho" : "kg/m³" , "g" : "m/s²"}
    )
    Archimedes_Principle = Formula(
        Eq( FB , V*rho*g),
        {"FB" : FB , "V" : V , "rho" : rho , "g" : g},
        {"FB" : "N" , "V" : "m³" , "rho" : "kg/m³" , "g" : "m/s²"}
    )
    Buoyancy_in_acc_frame = Formula(
        [Eq(Bh , T*sp.sin(theta*sp.pi/180)),Eq(Bv , M*g + T*sp.cos(theta*sp.pi/180))],
        {"Bh" : Bh , "Bv" : Bv , "T" : T , "M" : M , "g" : g , "theta" : theta},
        {"Bh" : "N" , "Bv" : "N" , "T" : "N" , "M" : "kg" , "g" : "m/s²" , "theta" : "deg"}
    )
    Iceberg_Problem = Formula(
        [Eq(V , Vo + Vi) , Eq(V/Vi , rho / den_body) , Eq(Vo/Vi , (rho - den_body)/den_body) , Eq(V/Vo , rho / (rho - den_body))],
        {"V" : V , "Vo" : Vo , "Vi" : Vi , "rho" : rho , "den_body" : den_body},
        {"V" : "m³" , "Vo" : "m³" , "Vi" : "m³" , "rho" : "kg/m³" , "den_body" : "kg/m³"},
    )
    Candle_Problem = Formula(
        [Eq(L , Lo + Li) , Eq(L/Li , rho / den_body) , Eq(Lo/Li , (rho - den_body)/den_body) , Eq(L/Lo , rho / (rho - den_body))],
        {"L" : L , "Lo" : Lo , "Li" : Li , "rho" : rho , "den_body" : den_body},
        {"L" : "m" , "Lo" : "m" , "Li" : "m" , "rho" : "kg/m³" , "den_body" : "kg/m³"},
    )
    Moving_a_floating_body_in_liquid = Formula(
        [Eq(V_initial , V_water + (mf/den_water) + (mwood/den_water)) , Eq(V_final , V_water + (mf / den_body) + (mwood/den_water))],
        {"V_initial" : V_initial , "V_final" : V_final , "V_water" : V_water , "den_body" : den_body , "den_water" : den_water , "mf" : mf , "mwood" : mwood},
        {"V_initial" : "m³" , "V_final" : "m³" , "V_water" : "m³" , "den_body" : "kg/m³" , "den_water" : "kg/m³" , "mf" : "kg" , "mwood" : "kg"}
    )
    Rubber_ball_submerged_in_liquid = Formula(
        [Eq(h , d*((den_water - den_body)/den_body)) , Eq(a , g*((den_water-den_body)/den_body))],
        {"h" : h , "d" : d , "den_water" : den_water , "den_body" : den_body , "a" : a , "g" : g},
        {"h" : "m" , "d" : "m" , "den_water" : "kg/m³" , "den_body" : "kg/m³" , "a" : "m/s²" , "g" : "m/s²"}
    )
    g_eff_time_velocity_hiting_ground = Formula(
        [Eq(geff , g*((den_body - rho)/den_body)),Eq(t , sp.sqrt(2*h/(g*((den_body - rho)/den_body)))),Eq(v , sp.sqrt(2*h*(g*((den_body - rho)/den_body))))],
        {"geff" : geff , "g" : g , "den_body" : den_body , "rho" : rho , "t" : t , "h" : h , "v" : v},
        {"geff" : "m/s²" , "g" : "m/s²" , "den_body" : "kg/m³" , "rho" : "kg/m³" , "t" : "s" , "h" : "m" , "v" : "m/s"}
    )
    Time_period_of_pendulum_of_geff = Formula(
        Eq(t,2*sp.pi*sp.sqrt(l/(g*((den_body - rho)/den_body)))),
        {"t" : t , "l" : l , "g" : g , "den_body" : den_body , "rho" : rho},
        {"t" : "s" , "l" : "m" , "g" : "m/s²" , "den_body" : "kg/m³" , "rho" : "kg/m³"}
    )
    Equation_of_continuity = Formula(
        Eq(A1*v1 , A2*v2),
        {"A1" : A1 , "v1" : v1 , "A2" : A2 , "v2" : v2},
        {"A1" : "m²" , "v1" : "m/s" , "A2" : "m²" , "v2" : "m/s"}
    )
    Bernoulli_Theorem = Formula(
        Eq(P1 + 0.5*rho*v1**2 + rho*g*H1 , P2 + 0.5*rho*v2**2 + rho*g*H2),
        {"P1" : P1 , "P2" : P2 , "v1" : v1 , "v2" : v2 , "H1" : H1 , "H2" : H2 , "rho" : rho , "g" : g},
        {"P1" : "Pa" , "P2" : "Pa" , "v1" : "m/s" , "v2" : "m/s" , "H1" : "m" , "H2" : "m" , "rho" : "kg/m³" , "g" : "m/s²"}
    )
    Pressure_velocity_trade_off = Formula(
        Eq(0.5*rho*v1**2 + P1 , 0.5*rho*v2**2 + P2),
        {"P1" : P1 , "P2" : P2 , "v1" : v1 , "v2" : v2 , "rho" : rho},
        {"P1" : "Pa" , "P2" : "Pa" , "v1" : "m/s" , "v2" : "m/s" , "rho" : "kg/m³"}
    )
    Venturimeter = Formula(
        Eq(v1 , sp.sqrt((2*(H1-H2)*g)/((A1/A2)**2 - 1))),
        {"v1" : v1 , "A1" : A1 , "A2" : A2 , "H1" : H1 , "H2" : H2 , "g" : g},
        {"v1" : "m/s" , "A1" : "m²" , "A2" : "m²" , "H1" : "m" , "H2" : "m" , "g" : "m/s²"}
    )
    Toricelli_Theorem = Formula(
        Eq(vefflux,sp.sqrt(2*(P1 - Patm + h*rho*g)/(rho*(1 - (A2/A1)**2)))),
        {"vefflux" : vefflux , "P1" : P1 , "Patm" : Patm , "h" : h , "rho" : rho , "g" : g , "A1" : A1 , "A2" : A2},
        {"vefflux" : "m/s" , "P1" : "Pa" , "Patm" : "Pa" , "h" : "m" , "rho" : "kg/m³" , "g" : "m/s²" , "A1" : "m²" , "A2" : "m²"}
    )
    Force_due_to_ejection_of_water = Formula(
        Eq(F , rho * A * v**2),
        {"F" : F , "A" : A , "rho" : rho , "v" : v},
        {"F" : "N" , "A" : "m²" , "rho" : "kg/m³" , "v" : "m/s"}
    )
    Time_taken_to_empty_tank_to_half_volume = Formula(
        Eq(t , (2*A*(sp.sqrt(h) - sp.sqrt(h/2))/(a*sp.sqrt(2*g)))),
        {"t" : t , "A" : A , "a" : a , "g" : g , "h" : h},
        {"t" : "s" , "A" : "m²" , "a" : "m²" , "g" : "m/s²" , "h" : "m"}
    )
    Velocity_of_efflux_in_two_immiscible_liquids = Formula(
        Eq(vefflux , sp.sqrt((2*g*(rho1*H1+rho2*H2))/rho2)),
        {"vefflux" : vefflux , "rho1" : rho1 , "rho2" : rho2 , "g" : g , "H1" : H1 , "H2" : H2},
        {"vefflux" : "m/s" , "rho1" : "kg/m³" , "rho2" : "kg/m³" , "g" : "m/s²" , "H1" : "m" , "H2" : "m"}
    )
    Surface_tension = Formula(
        Eq(Ts , F/l),
        {"Ts" : Ts , "F" : F , "l" : l},
        {"Ts" : "N/m" , "F" : "N" , "l" : "m"}
    )
    Force_due_to_St_on_bodies = Formula(
        Eq(F , Ts * 4 *sp.pi*(r1+r2)),
        {"F" : F , "Ts" : Ts , "r1" : r1 , "r2" : r2},
        {"F" : "N" , "Ts" : "N/m" , "r1" : "m" , "r2" : "m"}
    )
    Excess_pressure_inside_water_drop = Formula(
        Eq(Pi , Patm + (2*Ts)/r),
        {"Pi" : Pi , "Patm" : Patm , "Ts" : Ts , "r" : r},
        {"Pi" : "Pa" , "Patm" : "Pa" , "Ts" : "N/m" , "r" : "m"}
    )
    Excess_pressure_inside_soap_bubble_in_air = Formula(
        Eq(Pi , Patm + (4*Ts)/r),
        {"Pi" : Pi , "Patm" : Patm , "Ts" : Ts , "r" : r},
        {"Pi" : "Pa" , "Patm" : "Pa" , "Ts" : "N/m" , "r" : "m"}
    )
    Excess_pressure_inside_soap_bubble_in_water = Formula(
        Eq(Pi , Patm + (2*Ts)/r),
        {"Pi" : Pi , "Patm" : Patm , "Ts" : Ts , "r" : r},
        {"Pi" : "Pa" , "Patm" : "Pa" , "Ts" : "N/m" , "r" : "m"}
    )
    Surface_energy = Formula(
        Eq(Se , Ts * (Af - Ai)),
        {"Se" : Se , "Af" : Af , "Ai" : Ai , "Ts" : Ts},
        {"Se" : "J" , "Af" : "m²" , "Ai" : "m²" , "Ts" : "N/m"}
    )
    Work_done_in_formation_of_drop_of_radius_r = Formula(
        Eq(W , 4 * sp.pi * Ts * r**2),
        {"W" : W , "Ts" : Ts , "r" : r},
        {"W" : "J" , "Ts" : "N/m" , "r" : "m"}
    )
    Work_done_in_blowing_a_of_bubble_of_radius_r = Formula(
        Eq(W , 8 * sp.pi * Ts * r**2),
        {"W" : W , "Ts" : Ts , "r" : r},
        {"W" : "J" , "Ts" : "N/m" , "r" : "m"}
    )
    Work_done_in_blowing_a_of_bubble_of_radius_r1_to_r2 = Formula(
        Eq(W , 8 * sp.pi * Ts * (r2**2 - r1**2)),
        {"W" : W , "Ts" : Ts , "r2" : r2 , "r1" : r1},
        {"W" : "J" , "Ts" : "N/m" , "r2" : "m" , "r1" : r1}
    )
    Splitting_of_big_drop_to_small_drops = Formula(
        [
            # Small radius from Volume Conservation
            Eq(r, R / (n**sp.Rational(1, 3))), 
            
            # Initial Area (Big drop)
            Eq(Ai, 4 * sp.pi * R**2), 
            
            # Final Area (n small drops)
            Eq(Af, n * 4 * sp.pi * r**2), 
            
            # Change in Area
            Eq(delta_A, Af - Ai), 
            
            # Energy required (Work done = Ts * delta_A)
            Eq(E, Ts * delta_A),
            
            # Explicit Formula for Energy (using Big Radius R directly)
            Eq(E, 4 * sp.pi * Ts * R**2 * (n**sp.Rational(1, 3) - 1))
        ],
        {
            "r"       : r, 
            "R"       : R,           # Added Big radius
            "Ai"      : Ai, 
            "Af"      : Af, 
            "n"       : n, 
            "E"       : E, 
            "Ts"      : Ts, 
            "delta_A" : delta_A
        },
        {
            "r"       : "m", 
            "R"       : "m",         # Added Big radius unit
            "Ai"      : "m²", 
            "Af"      : "m²", 
            "n"       : "", 
            "E"       : "J", 
            "Ts"      : "N/m", 
            "delta_A" : "m²"
        }
    )
    Height_rise = Formula(
        Eq(h , 2*Ts*sp.cos(theta*sp.pi/180)/(r*rho*g)),
        {"h" : h , "Ts" : Ts , "theta" : theta , "r" : r , "rho" : rho , "g" : g},
        {"h" : "m" , "Ts" : "N/m" , "theta" : "deg" , "r" : "m" , "rho" : "kg/m³" , "g" : "m/s²"}
    )
    Coalesce_of_two_bubbles_isothermally_in_vacuum = Formula(
        [Eq(P1,4*Ts/r1) , Eq(P2,4*Ts/r2) , Eq(V1,sp.Rational(4,3)*sp.pi*r1**3) , Eq(V2,sp.Rational(4,3)*sp.pi*r2**3) , Eq(Pf , 4*Ts/r) ,Eq(Vf,sp.Rational(4,3)*sp.pi*r**3) , Eq(P1*V1 + P2*V2 , Pf*Vf) , Eq(r , sp.sqrt(r1**2 + r2**2))],
        {"P1" : P1 , "P2" : P2 , "V1" : V1 , "V2" : V2 , "Pf" : Pf , "Vf" : Vf , "r1" : r1 , "r2" : r2 , "r" : r , "Ts" : Ts},
        {"P1" : "Pa" , "P2" : "Pa" , "V1" : "m³" , "V2" : "m³" , "Pf" : "Pa" , "Vf" : "m³" , "r1" : "m" , "r2" : "m" , "r" : "m" , "Ts" : "N/m"}
    )
    Radius_of_common_surface_in_contact = Formula(
        Eq(r, r2*r1/(r2-r1)),
        {"r" : r , "r2" : r2 , "r1" : r1},
        {"r" : "m" , "r2" : "m" , "r1" : "m"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Mechanical Properties of Fluids - CHAIN OPTIMIZED.
        Formulas are broken down into intermediate variables for maximum auto-chaining.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (rel_den, den_body, den_water, P, F, A, rho, g, h, d, a_net, a, 
         theta, Pavg, Ptop, Pbottom, tau, b, omega, l, y, P1, P2, x, 
         Fh, Fv, V, W, F1, F2, A1, A2, H1, H2, FB, Bh, Bv, T, M, 
         Vi, Vo, L, Li, Lo, mf, mwood, V_initial, V_final, V_water, 
         geff, t, v, v1, v2, vefflux, Patm, rho1, rho2, Ts, r1, r2, 
         Pi, r, Af, Ai, Se, n, delta_A, E, R, V1, V2, Vf, Pf) = symbols(
            "rel_den den_body den_water P F A rho g h d a_net a "
            "theta Pavg Ptop Pbottom tau b omega l y P1 P2 x "
            "Fh Fv V W F1 F2 A1 A2 H1 H2 FB Bh Bv T M "
            "Vi Vo L Li Lo mf mwood V_initial V_final V_water "
            "geff t v v1 v2 vefflux Patm rho1 rho2 Ts r1 r2 "
            "Pi r Af Ai Se n delta_A E R V1 V2 Vf Pf"
        )

        # ── Formulas Dictionary (CHAIN OPTIMIZED) ──────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── BASIC PRESSURE & DENSITY ────────────────────────────
            # ════════════════════════════════════════════════════════

            "relative_density"
            : Eq(rel_den, den_body / den_water),

            "pressure"
            : Eq(P, F / A),

            "pressure_gravity"
            : Eq(P, rho * g * h),

            # Chained: F = P * A
            "force_from_pressure"
            : Eq(F, P * A),

            # ════════════════════════════════════════════════════════
            # ── ACCELERATED FRAME ───────────────────────────────────
            # ════════════════════════════════════════════════════════

            "acc_frame_net_acc"
            : Eq(a_net, sp.sqrt(a**2 + g**2)),

            "acc_frame_angle"
            : Eq(sp.tan(theta * sp.pi / 180), a / g),

            # Chained: P = rho * g_eff * h (where g_eff = a_net)
            "acc_frame_pressure"
            : Eq(P, h * rho * a_net),

            # ════════════════════════════════════════════════════════
            # ── FORCE ON WALL & DAM ─────────────────────────────────
            # ════════════════════════════════════════════════════════

            "side_wall_avg_pressure"
            : Eq(Pavg, (Ptop + Pbottom) / 2),

            # Chained: F = Pavg * A
            "side_wall_force"
            : Eq(F, Pavg * A),

            "side_wall_torque"
            : Eq(tau, (b * rho * g * h**3) / 6),

            "dam_force_horizontal"
            : Eq(Fh, h * rho * g * A / 2),

            "dam_force_vertical"
            : Eq(Fv, rho * g * V),

            # Chained: Uses Fh and Fv directly
            "dam_force_resultant"
            : Eq(F, sp.sqrt(Fh**2 + Fv**2)),

            # ════════════════════════════════════════════════════════
            # ── ROTATING FLUIDS ─────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "rotating_tube_pressure"
            : Eq(P2, P1 + (rho * omega**2 * (l**2 - y**2)) / 2),

            "rotated_axis_parabola"
            : Eq(y, omega**2 * x**2 / (2 * g)),

            # ════════════════════════════════════════════════════════
            # ── PASCAL'S LAW & MANOMETER ────────────────────────────
            # ════════════════════════════════════════════════════════

            "work_equalising_vessels"
            : Eq(W, (rho * A * g * (H1 - H2)**2) / 4),

            "pascal_law"
            : Eq(F2, F1 * A2 / A1),

            "open_tube_manometer"
            : Eq(P2, P1 + h * rho * g),

            # ════════════════════════════════════════════════════════
            # ── BUOYANCY & FLOATING BODIES ──────────────────────────
            # ════════════════════════════════════════════════════════

            "archimedes"
            : Eq(FB, V * rho * g),

            "buoyancy_acc_horiz"
            : Eq(Bh, T * sp.sin(theta * sp.pi / 180)),

            "buoyancy_acc_vert"
            : Eq(Bv, M * g + T * sp.cos(theta * sp.pi / 180)),

            "iceberg_total_vol"
            : Eq(V, Vo + Vi),

            "iceberg_ratio_V_Vi"
            : Eq(V / Vi, rho / den_body),

            "iceberg_ratio_Vo_Vi"
            : Eq(Vo / Vi, (rho - den_body) / den_body),

            "iceberg_ratio_V_Vo"
            : Eq(V / Vo, rho / (rho - den_body)),

            "candle_total_len"
            : Eq(L, Lo + Li),

            "candle_ratio_L_Li"
            : Eq(L / Li, rho / den_body),

            "candle_ratio_Lo_Li"
            : Eq(Lo / Li, (rho - den_body) / den_body),

            "candle_ratio_L_Lo"
            : Eq(L / Lo, rho / (rho - den_body)),

            "floating_body_initial_vol"
            : Eq(V_initial, V_water + mf / den_water + mwood / den_water),

            "floating_body_final_vol"
            : Eq(V_final, V_water + mf / den_body + mwood / den_water),

            # Chained: Uses intermediate geff
            "rubber_ball_geff"
            : Eq(geff, g * ((den_water - den_body) / den_body)),

            "rubber_ball_height"
            : Eq(h, d * geff / g),

            # Chained: Uses intermediate geff
            "sinking_geff"
            : Eq(geff, g * ((den_body - rho) / den_body)),

            "sinking_time"
            : Eq(t, sp.sqrt(2 * h / geff)),

            "sinking_vel"
            : Eq(v, sp.sqrt(2 * h * geff)),

            "geff_pendulum"
            : Eq(t, 2 * sp.pi * sp.sqrt(l / geff)),

            # ════════════════════════════════════════════════════════
            # ── FLUID DYNAMICS (BERNOULLI) ──────────────────────────
            # ════════════════════════════════════════════════════════

            "continuity"
            : Eq(A1 * v1, A2 * v2),

            "bernoulli"
            : Eq(P1 + sp.Rational(1, 2) * rho * v1**2 + rho * g * H1, 
                 P2 + sp.Rational(1, 2) * rho * v2**2 + rho * g * H2),

            "pressure_velocity_trade"
            : Eq(sp.Rational(1, 2) * rho * v1**2 + P1, 
                 sp.Rational(1, 2) * rho * v2**2 + P2),

            "venturimeter"
            : Eq(v1, sp.sqrt((2 * (H1 - H2) * g) / ((A1 / A2)**2 - 1))),

            "toricelli"
            : Eq(vefflux, sp.sqrt(2 * (P1 - Patm + h * rho * g) / (rho * (1 - (A2 / A1)**2)))),

            "ejection_force"
            : Eq(F, rho * A * v**2),

            "half_tank_empty_time"
            : Eq(t, (2 * A * (sp.sqrt(h) - sp.sqrt(h / 2)) / (a * sp.sqrt(2 * g)))),

            "efflux_immiscible"
            : Eq(vefflux, sp.sqrt((2 * g * (rho1 * H1 + rho2 * H2)) / rho2)),

            # ════════════════════════════════════════════════════════
            # ── SURFACE TENSION & VISCOSITY ─────────────────────────
            # ════════════════════════════════════════════════════════

            "surface_tension"
            : Eq(Ts, F / l),

            "st_concentric_rings_force"
            : Eq(F, Ts * 4 * sp.pi * (r1 + r2)),

            "excess_pressure_drop"
            : Eq(Pi, Patm + (2 * Ts) / r),

            "excess_pressure_bubble_air"
            : Eq(Pi, Patm + (4 * Ts) / r),

            "excess_pressure_bubble_water"
            : Eq(Pi, Patm + (2 * Ts) / r),

            "surface_energy"
            : Eq(Se, Ts * (Af - Ai)),

            "work_drop_formation"
            : Eq(W, 4 * sp.pi * Ts * r**2),

            "work_bubble_formation"
            : Eq(W, 8 * sp.pi * Ts * r**2),

            "work_bubble_expansion"
            : Eq(W, 8 * sp.pi * Ts * (r2**2 - r1**2)),

            "split_drop_vol_cons"
            : Eq(r, R / (n**sp.Rational(1, 3))),

            "split_drop_init_area"
            : Eq(Ai, 4 * sp.pi * R**2),

            "split_drop_final_area"
            : Eq(Af, n * 4 * sp.pi * r**2),

            "split_drop_delta_area"
            : Eq(delta_A, Af - Ai),

            # Chained: E = Ts * delta_A (Solver calculates delta_A from above first!)
            "split_drop_energy_general"
            : Eq(E, Ts * delta_A),

            "split_drop_energy_direct"
            : Eq(E, 4 * sp.pi * Ts * R**2 * (n**sp.Rational(1, 3) - 1)),

            "capillary_rise"
            : Eq(h, 2 * Ts * sp.cos(theta * sp.pi / 180) / (r * rho * g)),

            # Chained: Boyle's Law uses P1, V1 calculated from previous formulas
            "coalesce_p1"
            : Eq(P1, 4 * Ts / r1),

            "coalesce_p2"
            : Eq(P2, 4 * Ts / r2),

            "coalesce_v1"
            : Eq(V1, sp.Rational(4, 3) * sp.pi * r1**3),

            "coalesce_v2"
            : Eq(V2, sp.Rational(4, 3) * sp.pi * r2**3),

            "coalesce_pf"
            : Eq(Pf, 4 * Ts / r),

            "coalesce_vf"
            : Eq(Vf, sp.Rational(4, 3) * sp.pi * r**3),

            "coalesce_boyle"
            : Eq(P1 * V1 + P2 * V2, Pf * Vf),

            "coalesce_radius"
            : Eq(r, sp.sqrt(r1**2 + r2**2)),

            "common_surface_radius"
            : Eq(r, r1 * r2 / (r2 - r1)),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "rel_den"    : "",
            "den_body"   : "kg/m³",
            "den_water"  : "kg/m³",
            "P"          : "Pa",
            "F"          : "N",
            "A"          : "m²",
            "rho"        : "kg/m³",
            "g"          : "m/s²",
            "h"          : "m",
            "d"          : "m",
            "a_net"      : "m/s²",
            "a"          : "m/s²",
            "theta"      : "deg",
            "Pavg"       : "Pa",
            "Ptop"       : "Pa",
            "Pbottom"    : "Pa",
            "tau"        : "Nm",
            "b"          : "m",
            "omega"      : "s⁻¹",
            "l"          : "m",
            "y"          : "m",
            "P1"         : "Pa",
            "P2"         : "Pa",
            "x"          : "m",
            "Fh"         : "N",
            "Fv"         : "N",
            "V"          : "m³",
            "W"          : "J",
            "F1"         : "N",
            "F2"         : "N",
            "A1"         : "m²",
            "A2"         : "m²",
            "H1"         : "m",
            "H2"         : "m",
            "FB"         : "N",
            "Bh"         : "N",
            "Bv"         : "N",
            "T"          : "N",
            "M"          : "kg",
            "Vi"         : "m³",
            "Vo"         : "m³",
            "L"          : "m",
            "Li"         : "m",
            "Lo"         : "m",
            "mf"         : "kg",
            "mwood"      : "kg",
            "V_initial"  : "m³",
            "V_final"    : "m³",
            "V_water"    : "m³",
            "geff"       : "m/s²",
            "t"          : "s",
            "v"          : "m/s",
            "v1"         : "m/s",
            "v2"         : "m/s",
            "vefflux"    : "m/s",
            "Patm"       : "Pa",
            "rho1"       : "kg/m³",
            "rho2"       : "kg/m³",
            "Ts"         : "N/m",
            "r1"         : "m",
            "r2"         : "m",
            "Pi"         : "Pa",
            "r"          : "m",
            "Af"         : "m²",
            "Ai"         : "m²",
            "Se"         : "J",
            "n"          : "",
            "delta_A"    : "m²",
            "E"          : "J",
            "R"          : "m",
            "V1"         : "m³",
            "V2"         : "m³",
            "Vf"         : "m³",
            "Pf"         : "Pa",
        }

        return SmartSolver.solve(formulas, known, find, units)
