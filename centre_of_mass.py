import sympy as sp
from sympy import symbols , Eq
from core import Formula, SmartSolver, Calculus, Vector
subs = "₁₂₃₄₅₆₇₈₉"
class centre_of_mass:
    m,M,d,x1,x2,X_com,com,r,h,ɵ,V_com,x,L,v,u,v1c,v2c,v1,v2,m1,m2,p1c,p2c,KE,delta_KE,E,K,Hmax,g,F1c,F1,F2c,F2,p,theta,l,u2,u1,e,KEi ,KEf,pi,pf,tn,hn,vreb,n,ti,hi,t,alpha,rge,rgen,sx,dw=symbols("m M d x1 x2 X_com com r h ɵ V_com x L v u v1c v2c v1 v2 m1 m2 p1c p2c KE △KE E K Hmax g F1c F1 F2c F2 p theta l u2 u1 e KEi KEf pi pf tn hn vreb n ti hi t alpha rge rgen sx dw")
    
    @staticmethod
    def mass_moment(masses,x_coord = None,y_coord = None,z_coord = None):
        if not masses:
            raise ValueError("Mass list can't be empty")
        if x_coord is not None and len(masses)!=len(x_coord):
            raise ValueError("Masses and x_coord length mismatch")
        if y_coord is not None and len(masses)!=len(y_coord):
            raise ValueError("Masses and y_coord length mismatch")
        if z_coord is not None and len(masses)!=len(z_coord):
            raise ValueError("Masses and z_coord length mismatch")
        print(f"Given 📋 :- ")
        for i in range(len(masses)):
            print(f"m{subs[i]} = {masses[i]} Kg")
        if x_coord is not None:
            for i in range(len(x_coord)) : 
                print(f"x{subs[i]} = {x_coord[i]} m")
            print("\n")
        if y_coord is not None:
            for i in range(len(y_coord)) : 
                print(f"y{subs[i]} = {y_coord[i]} m")
            print("\n")
        if z_coord is not None:
            for i in range(len(z_coord)) : 
                print(f"z{subs[i]} = {z_coord[i]} m")
            print("\n")
        results={}
        m_total = sum(masses)
        if m_total == 0:
            raise ValueError("Total Mass Can't be Zero")

        if x_coord:
            print("Fomrula 📐")
            num = " + ".join([f"M{subs[i]} * x{subs[i]}" for i in range(len(x_coord))])
            den = " + ".join([f"M{subs[i]}" for i in range(len(x_coord))])
            print(f"X_com = ({num}) / ({den})\n")
            print("Solution 📝")
            numerator_xc = sum(m*x for m,x in zip(masses,x_coord))
            denominator_xc = m_total
            x_com = numerator_xc/denominator_xc
            terms_n = "+".join([f"{m}*{x}" for m , x in zip(masses,x_coord)])
            terms_d = "+".join([f"{m}" for m in masses])
            print(f"X_com = ({terms_n}) / ({terms_d})")
            print(f"X_com = ({numerator_xc}) / ({denominator_xc})")
            print(f"X_com  = {round(x_com,2)} m ")
            print("\n")
            results["x_com"] = x_com
        else:
            x_com = 0
            results["x_com"] = 0
        if y_coord:
            print("Fomrula 📐")
            num = " + ".join([f"M{subs[i]} * y{subs[i]}" for i in range(len(y_coord))])
            den = " + ".join([f"M{subs[i]}" for i in range(len(y_coord))])
            print(f"Y_com = ({num}) / ({den})\n")
            print("Solution 📝")
            numerator_yc = sum(m*y for m,y in zip(masses,y_coord))
            denominator_yc = m_total
            y_com = numerator_yc/denominator_yc
            terms_n = "+".join([f"{m}*{y}" for m , y in zip(masses,y_coord)])
            terms_d = "+".join([f"{m}" for m in masses])
            print(f"Y_com = ({terms_n}) / ({terms_d})")
            print(f"Y_com = ({numerator_yc}) / ({denominator_yc})")
            print(f"Y_com  = {round(y_com,2)} m ")
            print("\n")
            results["y_com"] = y_com
        else:
            y_com = 0
            results["y_com"] = 0
        
        if z_coord:
            print("Fomrula 📐")
            num = " + ".join([f"M{subs[i]} * z{subs[i]}" for i in range(len(z_coord))])
            den = " + ".join([f"M{subs[i]}" for i in range(len(z_coord))])
            print(f"Z_com = ({num}) / ({den})\n")
            print("Solution 📝")
            numerator_zc = sum(m*z for m,z in zip(masses,z_coord))
            denominator_zc = m_total
            z_com = numerator_zc/denominator_zc
            terms_n = "+".join([f"{m}*{z}" for m , z in zip(masses,z_coord)])
            terms_d = "+".join([f"{m}" for m in masses])
            print(f"Z_com = ({terms_n}) / ({terms_d})")
            print(f"Z_com = ({numerator_zc}) / ({denominator_zc})")
            print(f"Z_com  = {round(z_com,2)} m ")
            results["z_com"] = z_com
        else:
            z_com = 0
            results["z_com"] = 0
        
        r_com = Vector(x_com,y_com,z_com)
        print(f"\nR_com = {round(x_com,2)}î + {round(y_com,2)}ĵ + {round(z_com,2)}k̂")
        results["r_com"] = r_com
        return results
    
    Two_mass_sep_by_d = Formula(
        [Eq(x1,(m*d)/(m+M)),Eq(x2,(M*d)/(M+m))],
        {"M" : M , "m" : m , "d" : d , "x1" : x1 , "x2" : x2},  
        {"M" : "kg" , "m" : "kg" , "d" : "m" , "x1" : "m" , "x2" : "m"}  
    )
    Com_for_Semicircular_ring = Formula(
        Eq(com,2*r/sp.pi),
        {"r" : r , "com" : com},
        {"r" : "m" , "com" : "m"}
    )
    Com_for_Semicircular_disc = Formula(
        Eq(com,4*r/(3*sp.pi)),
        {"r" : r , "com" : com},
        {"r" : "m" , "com" : "m"}
    )
    Com_for_hemispheric_shell = Formula(
        Eq(com,r/2),
        {"r" : r , "com" : com},
        {"r" : "m" , "com" : "m"}
    )
    Com_for_hemisphere_solid = Formula(
        Eq(com,3*r/8),
        {"r" : r , "com" : com},
        {"r" : "m" , "com" : "m"}
    )
    Com_for_hollow_cone = Formula(
        Eq(com,h/3),
        {"h" : h , "com" : com},
        {"h" : "m" , "com" : "m"}
    )
    Com_for_solid_cone = Formula(
        Eq(com,h/4),
        {"h" : h , "com" : com},
        {"h" : "m" , "com" : "m"}
    )
    Com_for_circular_arc = Formula(
        Eq(com,r*sp.sin(ɵ)/(ɵ)), # <--- Removed * sp.pi/180
        {"r" : r , "com" : com , "ɵ" : ɵ},
        {"r" : "m" , "com" : "m" , "ɵ" : "rad"} # <--- Changed to rad
    )
    Com_for_sector_of_circular_plate = Formula(
        Eq(com,2*r*sp.sin(ɵ)/(3*(ɵ))), # <--- Removed * sp.pi/180
        {"r" : r , "com" : com , "ɵ" : ɵ},
        {"r" : "m" , "com" : "m" , "ɵ" : "rad"} # <--- Changed to rad
    )
    
    @staticmethod
    def Additive_System_2D_and_3D(Areas=None, Volume=None,
                                x_coord=None, y_coord=None, z_coord=None):

        # -------- SAFETY CHECKS --------
        if Areas is None and Volume is None:
            raise ValueError("Provide either Areas or Volume")

        if Areas is not None and Volume is not None:
            raise ValueError("Provide either Areas or Volume, not both")
        # --------------------------------

        if Areas is not None:

            if x_coord is not None and len(Areas) != len(x_coord):
                raise ValueError("Areas and x_coord length mismatch")
            if y_coord is not None and len(Areas) != len(y_coord):
                raise ValueError("Areas and y_coord length mismatch")
            if z_coord is not None and len(Areas) != len(z_coord):
                raise ValueError("Areas and z_coord length mismatch")

            print("Given📋 :- ")
            for i in range(len(Areas)):
                print(f"A{subs[i]} = {Areas[i]} m²")
            print()

            if x_coord is not None:
                for i in range(len(x_coord)):
                    print(f"x{subs[i]} = {x_coord[i]} m")
                print()

            if y_coord is not None:
                for i in range(len(y_coord)):
                    print(f"y{subs[i]} = {y_coord[i]} m")
                print()

            if z_coord is not None:
                for i in range(len(z_coord)):
                    print(f"z{subs[i]} = {z_coord[i]} m")
                print()

            results = {}

            # ---------- X ----------
            if x_coord is not None:
                print("Formula 📐")
                num = " + ".join([f"A{subs[i]} * x{subs[i]}" for i in range(len(x_coord))])
                den = " + ".join([f"A{subs[i]}" for i in range(len(x_coord))])
                print(f"Combined X_com = {num} / {den}\n")

                n_comb_xc = sum(A * x for A, x in zip(Areas, x_coord))
                d_comb_xc = sum(A for A in Areas)

                if d_comb_xc == 0:
                    raise ValueError("Total Area cannot be zero")

                comb_xc = n_comb_xc / d_comb_xc

                print(f"Combined X_com = {n_comb_xc} / {d_comb_xc}")
                print(f"Combined X_com = {round(comb_xc,2)} m\n")

                results["comb_xc"] = comb_xc
            else:
                comb_xc = 0
                results["comb_xc"] = 0

            # ---------- Y ----------
            if y_coord is not None:
                print("Formula 📐")
                num = " + ".join([f"A{subs[i]} * y{subs[i]}" for i in range(len(y_coord))])
                den = " + ".join([f"A{subs[i]}" for i in range(len(y_coord))])
                print(f"Combined Y_com = {num} / {den}\n")

                n_comb_yc = sum(A * y for A, y in zip(Areas, y_coord))
                d_comb_yc = sum(A for A in Areas)

                if d_comb_yc == 0:
                    raise ValueError("Total Area cannot be zero")

                comb_yc = n_comb_yc / d_comb_yc

                print(f"Combined Y_com = {n_comb_yc} / {d_comb_yc}")
                print(f"Combined Y_com = {round(comb_yc,2)} m\n")

                results["comb_yc"] = comb_yc
            else:
                comb_yc = 0
                results["comb_yc"] = 0

            # ---------- Z ----------
            if z_coord is not None:
                print("Formula 📐")
                num = " + ".join([f"A{subs[i]} * z{subs[i]}" for i in range(len(z_coord))])
                den = " + ".join([f"A{subs[i]}" for i in range(len(z_coord))])
                print(f"Combined Z_com = {num} / {den}\n")

                n_comb_zc = sum(A * z for A, z in zip(Areas, z_coord))
                d_comb_zc = sum(A for A in Areas)

                if d_comb_zc == 0:
                    raise ValueError("Total Area cannot be zero")

                comb_zc = n_comb_zc / d_comb_zc

                print(f"Combined Z_com = {n_comb_zc} / {d_comb_zc}")
                print(f"Combined Z_com = {round(comb_zc,2)} m\n")

                results["comb_zc"] = comb_zc
            else:
                comb_zc = 0
                results["comb_zc"] = 0

            comb_rc = Vector(comb_xc, comb_yc, comb_zc)
            print(f"R_com = {round(comb_xc,2)}î + {round(comb_yc,2)}ĵ + {round(comb_zc,2)}k̂")

            results["comb_rc"] = comb_rc
            return results

        # ================= VOLUME BRANCH =================
        else:

            if x_coord is not None and len(Volume) != len(x_coord):
                raise ValueError("Volume and x_coord length mismatch")
            if y_coord is not None and len(Volume) != len(y_coord):
                raise ValueError("Volume and y_coord length mismatch")
            if z_coord is not None and len(Volume) != len(z_coord):
                raise ValueError("Volume and z_coord length mismatch")

            print("Given📋 :- ")
            for i in range(len(Volume)):
                print(f"V{subs[i]} = {Volume[i]} m³")
            print()

            if x_coord is not None:
                for i in range(len(x_coord)):
                    print(f"x{subs[i]} = {x_coord[i]} m")
                print()

            if y_coord is not None:
                for i in range(len(y_coord)):
                    print(f"y{subs[i]} = {y_coord[i]} m")
                print()

            if z_coord is not None:
                for i in range(len(z_coord)):
                    print(f"z{subs[i]} = {z_coord[i]} m")
                print()

            results = {}

            # ---------- X ----------
            if x_coord is not None:
                print("Formula 📐")
                num = " + ".join([f"V{subs[i]} * x{subs[i]}" for i in range(len(x_coord))])
                den = " + ".join([f"V{subs[i]}" for i in range(len(x_coord))])
                print(f"Combined X_com = {num} / {den}\n")

                n_comb_xc = sum(V * x for V, x in zip(Volume, x_coord))
                d_comb_xc = sum(V for V in Volume)

                if d_comb_xc == 0:
                    raise ValueError("Total Volume cannot be zero")

                comb_xc = n_comb_xc / d_comb_xc

                print(f"Combined X_com = {n_comb_xc} / {d_comb_xc}")
                print(f"Combined X_com = {round(comb_xc,2)} m\n")

                results["comb_xc"] = comb_xc
            else:
                comb_xc = 0
                results["comb_xc"] = 0

            # ---------- Y ----------
            if y_coord is not None:
                print("Formula 📐")
                num = " + ".join([f"V{subs[i]} * y{subs[i]}" for i in range(len(y_coord))])
                den = " + ".join([f"V{subs[i]}" for i in range(len(y_coord))])
                print(f"Combined Y_com = {num} / {den}\n")

                n_comb_yc = sum(V * y for V, y in zip(Volume, y_coord))
                d_comb_yc = sum(V for V in Volume)

                if d_comb_yc == 0:
                    raise ValueError("Total Volume cannot be zero")

                comb_yc = n_comb_yc / d_comb_yc

                print(f"Combined Y_com = {n_comb_yc} / {d_comb_yc}")
                print(f"Combined Y_com = {round(comb_yc,2)} m\n")

                results["comb_yc"] = comb_yc
            else:
                comb_yc = 0
                results["comb_yc"] = 0

            # ---------- Z ----------
            if z_coord is not None:
                print("Formula 📐")
                num = " + ".join([f"V{subs[i]} * z{subs[i]}" for i in range(len(z_coord))])
                den = " + ".join([f"V{subs[i]}" for i in range(len(z_coord))])
                print(f"Combined Z_com = {num} / {den}\n")

                n_comb_zc = sum(V * z for V, z in zip(Volume, z_coord))
                d_comb_zc = sum(V for V in Volume)

                if d_comb_zc == 0:
                    raise ValueError("Total Volume cannot be zero")

                comb_zc = n_comb_zc / d_comb_zc

                print(f"Combined Z_com = {n_comb_zc} / {d_comb_zc}")
                print(f"Combined Z_com = {round(comb_zc,2)} m\n")

                results["comb_zc"] = comb_zc
            else:
                comb_zc = 0
                results["comb_zc"] = 0

            comb_rc = Vector(comb_xc, comb_yc, comb_zc)
            print(f"R_com = {round(comb_xc,2)}î + {round(comb_yc,2)}ĵ + {round(comb_zc,2)}k̂")

            results["comb_rc"] = comb_rc
            return results
            
    @staticmethod
    def Negative_System_2D_and_3D(Areas=None, Volume=None,
                                x_coord=None, y_coord=None, z_coord=None):

        # ----------- SAFETY CHECKS -----------
        if Areas is None and Volume is None:
            raise ValueError("Provide either Areas or Volume")

        if Areas is not None and Volume is not None:
            raise ValueError("Provide either Areas or Volume, not both")
        # --------------------------------------

        if Areas is not None:

            if x_coord is not None and len(Areas) != len(x_coord):
                raise ValueError("Areas and x_coord length mismatch")
            if y_coord is not None and len(Areas) != len(y_coord):
                raise ValueError("Areas and y_coord length mismatch")
            if z_coord is not None and len(Areas) != len(z_coord):
                raise ValueError("Areas and z_coord length mismatch")

            print("Given📋 :- ")
            for i in range(len(Areas)):
                print(f"A{subs[i]} = {Areas[i]} m²")
            print()

            if x_coord is not None:
                for i in range(len(x_coord)):
                    print(f"x{subs[i]} = {x_coord[i]} m")
                print()

            if y_coord is not None:
                for i in range(len(y_coord)):
                    print(f"y{subs[i]} = {y_coord[i]} m")
                print()

            if z_coord is not None:
                for i in range(len(z_coord)):
                    print(f"z{subs[i]} = {z_coord[i]} m")
                print()

            results = {}

            # ---------- X ----------
            if x_coord is not None:
                print("Fomrula 📐")
                num = " - ".join([f"A{subs[i]} * x{subs[i]}" for i in range(len(x_coord))])
                den = " - ".join([f"A{subs[i]}" for i in range(len(x_coord))])
                print(f"Combined X_com = {num} / {den}\n")

                n_comb_xc = Areas[0] * x_coord[0]
                for A, x in zip(Areas[1:], x_coord[1:]):
                    n_comb_xc -= A * x

                d_comb_xc = Areas[0]
                for A in Areas[1:]:
                    d_comb_xc -= A

                if d_comb_xc == 0:
                    raise ValueError("Total Area cannot be zero")

                comb_xc = n_comb_xc / d_comb_xc

                print(f"Combined X_com = {n_comb_xc} / {d_comb_xc}")
                print(f"Combined X_com = {round(comb_xc,2)} m\n")

                results["comb_xc"] = comb_xc
            else:
                comb_xc = 0
                results["comb_xc"] = 0

            # ---------- Y ----------
            if y_coord is not None:
                print("Fomrula 📐")
                num = " - ".join([f"A{subs[i]} * y{subs[i]}" for i in range(len(y_coord))])
                den = " - ".join([f"A{subs[i]}" for i in range(len(y_coord))])
                print(f"Combined Y_com = {num} / {den}\n")

                n_comb_yc = Areas[0] * y_coord[0]
                for A, y in zip(Areas[1:], y_coord[1:]):
                    n_comb_yc -= A * y

                d_comb_yc = Areas[0]
                for A in Areas[1:]:
                    d_comb_yc -= A

                if d_comb_yc == 0:
                    raise ValueError("Total Area cannot be zero")

                comb_yc = n_comb_yc / d_comb_yc

                print(f"Combined Y_com = {n_comb_yc} / {d_comb_yc}")
                print(f"Combined Y_com = {round(comb_yc,2)} m\n")

                results["comb_yc"] = comb_yc
            else:
                comb_yc = 0
                results["comb_yc"] = 0

            # ---------- Z ----------
            if z_coord is not None:
                print("Fomrula 📐")
                num = " - ".join([f"A{subs[i]} * z{subs[i]}" for i in range(len(z_coord))])
                den = " - ".join([f"A{subs[i]}" for i in range(len(z_coord))])
                print(f"Combined Z_com = {num} / {den}\n")

                n_comb_zc = Areas[0] * z_coord[0]
                for A, z in zip(Areas[1:], z_coord[1:]):
                    n_comb_zc -= A * z

                d_comb_zc = Areas[0]
                for A in Areas[1:]:
                    d_comb_zc -= A

                if d_comb_zc == 0:
                    raise ValueError("Total Area cannot be zero")

                comb_zc = n_comb_zc / d_comb_zc

                print(f"Combined Z_com = {n_comb_zc} / {d_comb_zc}")
                print(f"Combined Z_com = {round(comb_zc,2)} m\n")

                results["comb_zc"] = comb_zc
            else:
                comb_zc = 0
                results["comb_zc"] = 0

            comb_rc = Vector(comb_xc, comb_yc, comb_zc)
            print(f"R_com = {round(comb_xc,2)}î + {round(comb_yc,2)}ĵ + {round(comb_zc,2)}k̂")

            results["comb_rc"] = comb_rc
            return results

        # ================= VOLUME BRANCH =================
        else:

            if x_coord is not None and len(Volume) != len(x_coord):
                raise ValueError("Volume and x_coord length mismatch")
            if y_coord is not None and len(Volume) != len(y_coord):
                raise ValueError("Volume and y_coord length mismatch")
            if z_coord is not None and len(Volume) != len(z_coord):
                raise ValueError("Volume and z_coord length mismatch")

            print("Given📋 :- ")
            for i in range(len(Volume)):
                print(f"V{subs[i]} = {Volume[i]} m³")
            print()

            if x_coord is not None:
                for i in range(len(x_coord)):
                    print(f"x{subs[i]} = {x_coord[i]} m")
                print()

            if y_coord is not None:
                for i in range(len(y_coord)):
                    print(f"y{subs[i]} = {y_coord[i]} m")
                print()

            if z_coord is not None:
                for i in range(len(z_coord)):
                    print(f"z{subs[i]} = {z_coord[i]} m")
                print()

            results = {}

            # ---------- X ----------
            if x_coord is not None:
                print("Fomrula 📐")
                num = " - ".join([f"V{subs[i]} * x{subs[i]}" for i in range(len(x_coord))])
                den = " - ".join([f"V{subs[i]}" for i in range(len(x_coord))])
                print(f"Combined X_com = {num} / {den}\n")

                n_comb_xc = Volume[0] * x_coord[0]
                for V, x in zip(Volume[1:], x_coord[1:]):
                    n_comb_xc -= V * x

                d_comb_xc = Volume[0]
                for V in Volume[1:]:
                    d_comb_xc -= V

                if d_comb_xc == 0:
                    raise ValueError("Total Volume cannot be zero")

                comb_xc = n_comb_xc / d_comb_xc

                print(f"Combined X_com = {n_comb_xc} / {d_comb_xc}")
                print(f"Combined X_com = {round(comb_xc,2)} m\n")

                results["comb_xc"] = comb_xc
            else:
                comb_xc = 0
                results["comb_xc"] = 0

            # ---------- Y ----------
            if y_coord is not None:
                print("Fomrula 📐")
                num = " - ".join([f"V{subs[i]} * y{subs[i]}" for i in range(len(y_coord))])
                den = " - ".join([f"V{subs[i]}" for i in range(len(y_coord))])
                print(f"Combined Y_com = {num} / {den}\n")

                n_comb_yc = Volume[0] * y_coord[0]
                for V, y in zip(Volume[1:], y_coord[1:]):
                    n_comb_yc -= V * y

                d_comb_yc = Volume[0]
                for V in Volume[1:]:
                    d_comb_yc -= V

                if d_comb_yc == 0:
                    raise ValueError("Total Volume cannot be zero")

                comb_yc = n_comb_yc / d_comb_yc

                print(f"Combined Y_com = {n_comb_yc} / {d_comb_yc}")
                print(f"Combined Y_com = {round(comb_yc,2)} m\n")

                results["comb_yc"] = comb_yc
            else:
                comb_yc = 0
                results["comb_yc"] = 0

            # ---------- Z ----------
            if z_coord is not None:
                print("Fomrula 📐")
                num = " - ".join([f"V{subs[i]} * z{subs[i]}" for i in range(len(z_coord))])
                den = " - ".join([f"V{subs[i]}" for i in range(len(z_coord))])
                print(f"Combined Z_com = {num} / {den}\n")

                n_comb_zc = Volume[0] * z_coord[0]
                for V, z in zip(Volume[1:], z_coord[1:]):
                    n_comb_zc -= V * z

                d_comb_zc = Volume[0]
                for V in Volume[1:]:
                    d_comb_zc -= V

                if d_comb_zc == 0:
                    raise ValueError("Total Volume cannot be zero")

                comb_zc = n_comb_zc / d_comb_zc

                print(f"Combined Z_com = {n_comb_zc} / {d_comb_zc}")
                print(f"Combined Z_com = {round(comb_zc,2)} m\n")

                results["comb_zc"] = comb_zc
            else:
                comb_zc = 0
                results["comb_zc"] = 0

            comb_rc = Vector(comb_xc, comb_yc, comb_zc)
            print(f"R_com = {round(comb_xc,2)}î + {round(comb_yc,2)}ĵ + {round(comb_zc,2)}k̂")

            results["comb_rc"] = comb_rc
            return results
            
    @staticmethod
    def Velocity_of_com(Masses, Velocities):

        if not Masses:
            raise ValueError("Mass list cannot be empty")

        if len(Masses) != len(Velocities):
            raise ValueError("Masses and Velocities length mismatch")

        print("Given📋\n")

        for i in range(len(Masses)):
            print(f"M{subs[i]} = {Masses[i]} Kg")
        print()

        for i in range(len(Velocities)):
            print(f"v{subs[i]} = {Velocities[i]} m/s")
        print()

        print("Formula 📐\n")

        n_form = " + ".join([f"M{subs[i]} x v{subs[i]}" for i in range(len(Masses))])
        d_form = " + ".join([f"M{subs[i]}" for i in range(len(Masses))])
        print(f"v_com = ({n_form}) / ({d_form})\n")

        n_vcom = sum(M*v for M, v in zip(Masses, Velocities))
        d_vcom = sum(Masses)

        if d_vcom == 0:
            raise ValueError("Total mass cannot be zero")

        v_com = n_vcom / d_vcom

        print(f"v_com = ({n_vcom}) / ({d_vcom})\n")
        print(f"v_com = {round(v_com,2)} m/s\n")

        return round(v_com, 2)
        
    @staticmethod
    def Acceleration_of_com(Masses, Acceleration):

        if not Masses:
            raise ValueError("Mass list cannot be empty")

        if len(Masses) != len(Acceleration):
            raise ValueError("Masses and Acceleration length mismatch")

        print("Given📋\n")

        for i in range(len(Masses)):
            print(f"M{subs[i]} = {Masses[i]} Kg")
        print()

        for i in range(len(Acceleration)):
            print(f"a{subs[i]} = {Acceleration[i]} m/s²")
        print()

        print("Formula 📐\n")

        n_form = " + ".join([f"M{subs[i]} x a{subs[i]}" for i in range(len(Masses))])
        d_form = " + ".join([f"M{subs[i]}" for i in range(len(Masses))])
        print(f"a_com = ({n_form}) / ({d_form})\n")

        n_acom = sum(M*a for M, a in zip(Masses, Acceleration))
        d_acom = sum(Masses)

        if d_acom == 0:
            raise ValueError("Total mass cannot be zero")

        a_com = n_acom / d_acom

        print(f"a_com = ({n_acom}) / ({d_acom})\n")
        print(f"a_com = {round(a_com,2)} m/s²\n")

        return round(a_com, 2)
        
    Boat_and_planck_problem = Formula(
        Eq(x,m*L/(M+m)),
        {"x" : x , "m" : m , "L" : L , "M" : M},
        {"x" : "m" , "m" : "kg" , "L" : "m" , "M" : "kg"}
    )
    Recoil_Ground = Formula(
    Eq(v, m*u/M),
    {"v": v, "u": u, "m": m, "M": M},
    {"v": "m/s", "u": "m/s", "m": "kg", "M": "kg"}
    )

    Recoil_Relative = Formula(
        Eq(v, m*u/(M+m)),
        {"v": v, "u": u, "m": m, "M": M},
        {"v": "m/s", "u": "m/s", "m": "kg", "M": "kg"}
    )
    Com_Frame = Formula(
        [Eq(v1c,(m2*(v1-v2))/(m1+m2)),Eq(v2c,m1*(v2-v1)/(m1+m2)),Eq(p1c,m1*m2*(v1-v2)/(m1+m2)),Eq(p2c,m1*m2*(v2-v1)/(m1+m2))],
        {"v1c" : v1c , "v2c" : v2c , "v1" : v1 , "v2" : v2 , "m1" : m1 , "m2" : m2 , "p1c" : p1c , "p2c" : p2c },
        {"v1c" : "m/s" , "v2c" : "m/s" , "v1" : "m/s" , "v2" : "m/s" , "m1" : "kg" , "m2" : "kg" , "p1c" : "kgm/s" , "p2c" : "kgm/s" }
    )
    Kinetic_Energy_of_a_System = Formula(
        Eq(KE,(0.5*(m1+m2)*((m1*v1+m2*v2)/(m1+m2))**2) + ((0.5*(m1*m2)*(v1-v2)**2)/(m1+m2))),
        {"KE" : KE , "m1" : m1 , "m2" : m2 , "v1" : v1 , "v2" : v2},
        {"KE" : "J" , "m1" : "kg" , "m2" : "kg" , "v1" : "m/s" , "v2" : "m/s"}
    )
    Kinetic_Energy_after_inelastic_collision = Formula(
    Eq(KE, 0.5*((m1*u1) + (m2*u2))**2/(m1+m2)),
    {"KE": KE, "m1": m1, "m2": m2, "u1": u1, "u2": u2},
    {"KE": "J", "m1": "kg", "m2": "kg", "u1": "m/s", "u2": "m/s"}
    )
    Loss_of_Kinetic_Energy_after_inelastic_collision = Formula(
    Eq(delta_KE, (0.5*(m1*m2)*(u1-u2)**2)/(m1+m2)),
    {"△KE": delta_KE, "m1": m1, "m2": m2, "u1": u1, "u2": u2},
    {"△KE": "J", "m1": "kg", "m2": "kg", "u1": "m/s", "u2": "m/s"}
    )
    Max_Energy_stored_after_elastic_collision = Formula(
    [Eq(E,  (0.5*(m1*m2)*(u1-u2)**2)/(m1+m2)),     # Max stored energy
     Eq(KE, 0.5*((m1*u1+m2*u2)**2)/(m1+m2))],      # KE of COM
    {"E": E, "KE": KE, "m1": m1, "m2": m2, "u1": u1, "u2": u2},
    {"E": "J", "KE": "J", "m1": "kg", "m2": "kg",
     "u1": "m/s", "u2": "m/s"}
    )

    Max_Compression_in_spring_velocity = Formula(
        Eq(K*x**2,((m1*m2)/(m1+m2))*(v1-v2)**2),
        {"K" : K , "x" : x , "m1" : m1 , "m2" : m2 , "v1" : v1 , "v2" : v2},
        {"K" : "kg/s²" , "x" : "m" , "m1" : "kg" , "m2" : "kg" , "v1" : "m/s" , "v2" : "m/s"}
    )
    Hmax_Obtained = Formula(
        Eq(Hmax, (m*v)**2/(2*g*(M+m)**2)),
        {"Hmax" : Hmax , "M" : M , "m" : m , "v" : v , "g" : g},
        {"Hmax" : "m" , "M" : "kg" , "m" : "kg" , "v" : "m/s" , "g" : "m/s²"}
    )
    Force_Analysis = Formula(
        [Eq(F1c, (m2*F1 - m1*F2)/(m1+m2)),Eq(F2c, (m1*F2 - m2*F1)/(m1+m2))],
        {"F1c" : F1c , "F2c" : F2c , "m1" : m1 , "m2" : m2 , "F1" : F1 , "F2" : F2},
        {"F1c" : "N" , "F2c" : "N" , "m1" : "kg" , "m2" : "kg" , "F1" : "N" , "F2" : "N"}
    )
    Max_Compression_in_spring_Force = Formula(
        Eq(x,2*(m2*F1 - m1*F2)/(K*(m1+m2))),
        {"K" : K , "x" : x , "m1" : m1 , "m2" : m2 , "F1" : F1 , "F2" : F2},
        {"K" : "kg/s²" , "x" : "m" , "m1" : "kg" , "m2" : "kg" , "F1" : "N" , "F2" : "N"}
    )
    Explosion_of_bomb_at_rest = Formula(
        Eq(KE ,(0.5*((m1*v1)**2)*(m1+m2))/(m1*m2)),
        {"m1" : m1 , "v1" : v1 , "m2" : m2 , "KE" : KE},
        {"m1" : "kg" , "v1" : "m/s" , "m2" : "kg" , "KE" : "J"},
    )
    Velocity_of_body_and_wedge_after_being_separated = Formula(
        [Eq(m*g*h ,(0.5 * ((m*v1**2)*(m+M)))/(m*M)),Eq(M*g*h,(0.5 * ((M*v2**2)*(m+M)))/(m*M))],
        {"m" : m , "v1" : v1 , "M" : M , "v2" : v2 , "g" : g , "h" : h},
        {"m" : "kg" , "v1" : "m/s" , "M" : "kg" , "v2" : "m/s" , "g" : "m/s²" , "h" : "m"}
    )
    Velocity_of_block_after_separation = Formula(
        [Eq(0.5*K*x**2 ,(0.5 * ((m*v1**2)*(m+M)))/(m*M)),Eq(0.5*K*x**2,(0.5 * ((M*v2**2)*(m+M)))/(m*M))],
        {"m" : m , "v1" : v1 , "M" : M , "v2" : v2 , "K" : K , "x" : x},
        {"m" : "kg" , "v1" : "m/s" , "M" : "kg" , "v2" : "m/s" , "K" : "kg/s²" , "x" : "m"}
    )
    Block_Bullet_System = Formula(
        [Eq(V_com,m*u/(m+M)) , Eq(sp.cos(theta) , ((2*g*l) - V_com**2)/(2*g*l)) , Eq(h , l*(1-sp.cos(theta)))], # <--- Removed * sp.pi/180
        {"V_com" : V_com , "m" : m , "u" : u , "M" : M , "theta" : theta , "g" : g , "l" : l , "h" : h},
        {"V_com" : "m/s" , "m" : "kg" , "u" : "m/s" , "M" : "kg" , "theta" : "rad" , "g" : "m/s²" , "l" : "m" , "h" : "m"} # <--- Changed to rad
    )
    Coefficient_of_restitution = Formula(
        Eq(e , (v2-v1)/(u1-u2)),
        {"e" : e , "v2" : v2 , "v1" : v1 , "u2" : u2 , "u1" : u1},
        {"e" : "" , "v2" : "m/s" , "v1" : "m/s" , "u2" : "m/s" , "u1" : "m/s"}
    )
    Elastic_Collision_before_collision = Formula(
        [Eq(KEi,(0.5*m1*u1**2)+(0.5*m2*u2**2)) , Eq(pi,m1*u1+m2*u2)],
        {"KEi" : KEi , "m1" : m1 , "m2" : m2 , "u1" : u1 , "u2" : u2 , "pi" : pi},
        {"KEi" : "J" , "m1" : "kg" , "m2" : "kg" , "u1" : "m/s" , "u2" : "m/s" , "pi" : "kgm/s"}
    )
    Elastic_Collision_at_collision = Formula(
    [Eq(e, 1),
     Eq(E,  (0.5*m1*m2*(u1-u2)**2)/(m1+m2)),
     Eq(KE, 0.5*(m1+m2)*((m1*u1+m2*u2)/(m1+m2))**2),
     Eq(p,  (m1+m2)*((m1*u1+m2*u2)/(m1+m2)))],  # Removed **2
    {"e": e, "KE": KE, "m1": m1, "m2": m2,
     "u1": u1, "u2": u2, "E": E, "p": p},
    {"e": "", "KE": "J", "m1": "kg", "m2": "kg",
     "u1": "m/s", "u2": "m/s", "E": "J", "p": "kgm/s"}
    )
    Elastic_Collision_after_collision = Formula(
        [Eq(KEf,(0.5*m1*v1**2)+(0.5*m2*v2**2)) , Eq(pf,m1*v1+m2*v2)],
        {"KEf" : KEf , "m1" : m1 , "m2" : m2 , "v1" : v1 , "v2" : v2 , "pf" : pf},
        {"KEf" : "J" , "m1" : "kg" , "m2" : "kg" , "v1" : "m/s" , "v2" : "m/s" , "pf" : "kgm/s"}
    )
    Inelastic_Collision_before_collision = Formula(
        [Eq(e,0),Eq(KEi,(0.5*m1*u1**2)+(0.5*m2*u2**2)) , Eq(pi,m1*u1+m2*u2)],
        {"KEi" : KEi , "m1" : m1 , "m2" : m2 , "u1" : u1 , "u2" : u2 , "pi" : pi , "e" : e},
        {"KEi" : "J" , "m1" : "kg" , "m2" : "kg" , "u1" : "m/s" , "u2" : "m/s" , "pi" : "kgm/s" , "e" : ""}
    )
    Inelastic_Collision_at_collision = Formula(
    [Eq(KE, 0.5*(m1+m2)*((m1*u1+m2*u2)/(m1+m2))**2),
     Eq(p,  (m1+m2)*((m1*u1+m2*u2)/(m1+m2)))],  # Removed **2
    {"KE": KE, "m1": m1, "m2": m2,
     "u1": u1, "u2": u2, "p": p},
    {"KE": "J", "m1": "kg", "m2": "kg",
     "u1": "m/s", "u2": "m/s", "p": "kgm/s"}
    )
    Inelastic_Collision_after_collision = Formula(
    [Eq(E,   (0.5*m1*m2*(u1-u2)**2)/(m1+m2)),
     Eq(KEf, 0.5*(m1+m2)*((m1*u1+m2*u2)/(m1+m2))**2),
     Eq(pf,  (m1+m2)*((m1*u1+m2*u2)/(m1+m2)))],  # Removed **2
    {"KEf": KEf, "m1": m1, "m2": m2,
     "u1": u1, "u2": u2, "pf": pf, "E": E},
    {"KEf": "J", "m1": "kg", "m2": "kg",
     "u1": "m/s", "u2": "m/s", "pf": "kgm/s", "E": "J"}
    )
    Velocity_after_collision = Formula(
        [Eq(v1, (((m1-e*m2)*u1) + ((1+e)*m2*u2))/(m1+m2)) , Eq(v2 , (((m2-e*m1)*u2) + ((1+e)*m1*u1))/(m1+m2))],
        {"v1" : v1 , "m1" : m1 , "m2" : m2 , "e" : e , "v2" : v2 , "u1" : u1 , "u2" : u2},
        {"v1" : "m/s" , "m1" : "kg" , "m2" : "kg" , "e" : "" , "v2" : "m/s" , "u1" : "m/s" , "u2" : "m/s"}
    )
    Loss_of_Energy = Formula(
    Eq(delta_KE, (0.5*(m1*m2)*((u1-u2)**2)*(1-(e**2)))/(m1+m2)),
    {"△KE": delta_KE, "m1": m1, "m2": m2,     # ✅ Added delta_KE
     "e": e, "u1": u1, "u2": u2},
    {"△KE": "J", "m1": "kg", "m2": "kg",      # ✅ Added unit
     "e": "", "u1": "m/s", "u2": "m/s"}
    )
    Bouncing_of_balls_nth_bounces = Formula(
        [Eq(tn,e**n*ti) , Eq(hn , e**(2*n)*hi) , Eq(vreb,e**n*u)],
        {"tn" : tn , "ti" : ti , "hn" : hn , "hi" : hi , "e" : e , "n" : n , "vreb" : vreb , "u" : u},
        {"tn" : "s" , "ti" : "s" , "hn" : "m" , "hi" : "m" , "e" : "" , "n" : "" , "vreb" : "m/s" , "u" : "m/s"}
    ) 
    Total_time_after_n_bounces = Formula(
        Eq(t , (2*u)/(g*(1-e))),
        {"t" : t , "u" : u , "g" : g , "e" : e},
        {"t" : "s" , "u" : "m/s" , "g" : "m/s²" , "e" : ""}
    )
    Total_Distance_after_n_bounces = Formula(
        Eq(h , ((u**2)*(1+e**2))/(2*g*(1-(e**2)))),
        {"h" : h , "u" : u , "g" : g , "e" : e},
        {"h" : "m" , "u" : "m/s" , "g" : "m/s²" , "e" : ""}
    )
    Oblique_Collision_on_horizontal_ground = Formula(
        [Eq(v,((((e**2)*(u**2)*(sp.cos(theta)**2))) + ((u**2)*(sp.sin(theta)**2)))**0.5) , Eq(sp.tan(alpha) , sp.tan(theta)/e)], # <--- Removed * sp.pi/180
        {"e" : e , "theta" : theta , "u" : u , "alpha" : alpha , "v" : v},
        {"e" : "" , "theta" : "rad" , "u" : "m/s" , "alpha" : "rad" , "v" : "m/s"} # <--- Changed to rad
    )
    Projectile_Motion_with_collision = Formula(
        [Eq(ti,(2*u*sp.sin(theta))/g) , Eq(hi , ((u**2)*((sp.sin(theta))**2))/(2*g)) , Eq(rge,((u**2)*(sp.sin(2*theta)))/g) , Eq(tn,e**n*ti) , Eq(hn , e**(2*n)*hi) , Eq(rgen,e**n*rge) , Eq(alpha, sp.atan((e**n) * sp.tan(theta)))], # <--- Removed * sp.pi/180 and * 180/sp.pi
        {"ti" : ti , "tn" : tn , "hi" : hi , "hn" : hn , "n" : n , "u" : u , "g" : g , "theta" : theta , "alpha" : alpha , "e" : e , "rge" : rge , "rgen" : rgen},
        {"ti" : "s" , "tn" : "s" , "hi" : "m" , "hn" : "m" , "n" : "" , "u" : "m/s" , "g" : "m/s²" , "theta" : "rad" , "alpha" : "rad" , "e" : "" , "rge" : "m" , "rgen" : "m"} # <--- Changed to rad
    )
    Oblique_Collision_Incline = Formula(
        [Eq(t,((2*e)*((2*g*h)**0.5))/g),Eq(Hmax,(e**2)*h*(sp.cos(theta))),Eq(sx,(((2*g*h)**0.5)*(sp.sin(theta))*((2*e*((2*g*h)**0.5))/g)) + ((0.5*g*sp.sin(theta))*((2*e*((2*g*h)**0.5))/g)**2))], # <--- Removed * sp.pi/180
        {"t" : t , "Hmax" : Hmax , "e" : e , "g" : g , "h" : h , "theta" : theta ,"sx" : sx},
        {"t" : "s" , "Hmax" : "m" , "e" : "" , "g" : "m/s²" , "h" : "m" , "theta" : "rad" , "sx" : "m"} # <--- Changed to rad
    )
    Projectile_Motion_with_collision_imp_case = Formula(
        [Eq(e,1),Eq(dw,rge/2)],
        {"e" : e , "dw" : dw , "rge" : rge},
        {"e" : "" , "dw" : "m" , "rge" : "m"}
    )
    
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Centre of Mass - ALL FORMULAS.
        Auto-chains all formulas to solve complex problems.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (m, M, d, x1, x2, X_com, com, r, h, ɵ, V_com, x, L, v, u,
        v1c, v2c, v1, v2, m1, m2, p1c, p2c, KE, delta_KE, E, K,
        Hmax, g, F1c, F1, F2c, F2, p, theta, l, u2, u1, e, KEi,
        KEf, pi, pf, tn, hn, vreb, n, ti, hi, t, alpha, rge, rgen,
        sx, dw) = symbols(
            "m M d x1 x2 X_com com r h ɵ V_com x L v u "
            "v1c v2c v1 v2 m1 m2 p1c p2c KE △KE E K "
            "Hmax g F1c F1 F2c F2 p theta l u2 u1 e KEi "
            "KEf pi pf tn hn vreb n ti hi t alpha rge rgen "
            "sx dw"
        )

        # ── Formulas Dictionary ─────────────────────────────────────
        formulas = {

            # ── COM Positions ───────────────────────────────────────
            "centre_of_mass_two_particles": Eq(
                X_com, (m1 * x1 + m2 * x2) / (m1 + m2)
            ),
            "two_mass_x1"               : Eq(x1,   (m * d) / (m + M)),
            "two_mass_x2"               : Eq(x2,   (M * d) / (M + m)),

            "com_semicircular_ring"     : Eq(com,   2 * r / sp.pi),
            "com_semicircular_disc"     : Eq(com,   4 * r / (3 * sp.pi)),
            "com_hemispheric_shell"     : Eq(com,   r / 2),
            "com_hemisphere_solid"      : Eq(com,   3 * r / 8),
            "com_hollow_cone"           : Eq(com,   h / 3),
            "com_solid_cone"            : Eq(com,   h / 4),
            "com_circular_arc"          : Eq(com,   r * sp.sin(ɵ) / ɵ), # <--- Removed * sp.pi/180
            "com_sector_circular_plate" : Eq(com,   2 * r * sp.sin(ɵ) / (3 * ɵ)), # <--- Removed * sp.pi/180

            # ── Boat/Plank ──────────────────────────────────────────
            "boat_plank"                : Eq(x,     m * L / (M + m)),

            # ── Recoil ──────────────────────────────────────────────
            "recoil_ground"             : Eq(v,     m * u / M),
            "recoil_relative"           : Eq(v,     m * u / (M + m)),

            # ── COM Frame ───────────────────────────────────────────
            "com_frame_v1c"             : Eq(v1c,   (m2 * (v1 - v2)) / (m1 + m2)),
            "com_frame_v2c"             : Eq(v2c,   m1 * (v2 - v1) / (m1 + m2)),
            "com_frame_p1c"             : Eq(p1c,   m1 * m2 * (v1 - v2) / (m1 + m2)),
            "com_frame_p2c"             : Eq(p2c,   m1 * m2 * (v2 - v1) / (m1 + m2)),

            # ── Kinetic Energy ──────────────────────────────────────
            "ke_system"                 : Eq(KE,    (sp.Rational(1,2) * (m1 + m2) *
                                                    ((m1*v1 + m2*v2) / (m1 + m2))**2) +
                                                    (sp.Rational(1,2) * (m1*m2) *
                                                    (v1 - v2)**2 / (m1 + m2))),

            "ke_inelastic"              : Eq(KE,    sp.Rational(1,2) *
                                                    ((m1*u1 + m2*u2)**2) / (m1 + m2)),

            "ke_loss_inelastic"         : Eq(delta_KE, (sp.Rational(1,2) * m1 * m2 *
                                                    (u1 - u2)**2) / (m1 + m2)),

            # ── Max Energy / Spring ─────────────────────────────────
            "max_energy_elastic"        : Eq(E,     (sp.Rational(1,2) * m1 * m2 *
                                                    (u1 - u2)**2) / (m1 + m2)),

            "ke_com"                    : Eq(KE,    sp.Rational(1,2) *
                                                    ((m1*u1 + m2*u2)**2) / (m1 + m2)),

            "spring_compression_vel"    : Eq(K * x**2, (m1*m2 / (m1 + m2)) * (v1 - v2)**2),

            # ── Hmax After Inelastic ────────────────────────────────
            "hmax_inelastic"            : Eq(Hmax,  (m * v)**2 / (2 * g * (M + m)**2)),

            # ── Force in COM Frame ──────────────────────────────────
            "force_com_F1c"             : Eq(F1c,   (m2*F1 - m1*F2) / (m1 + m2)),
            "force_com_F2c"             : Eq(F2c,   (m1*F2 - m2*F1) / (m1 + m2)),

            "spring_compression_force"  : Eq(x,     2 * (m2*F1 - m1*F2) / (K * (m1 + m2))),

            # ── Explosion ───────────────────────────────────────────
            "explosion_at_rest"         : Eq(KE,    sp.Rational(1,2) *
                                                    ((m1*v1)**2) * (m1 + m2) / (m1 * m2)),

            # ── Wedge ───────────────────────────────────────────────
            "wedge_vel_m"               : Eq(m * g * h,
                                            sp.Rational(1,2) *
                                            ((m * v1**2) * (m + M)) / (m * M)),

            "wedge_vel_M"               : Eq(M * g * h,
                                            sp.Rational(1,2) *
                                            ((M * v2**2) * (m + M)) / (m * M)),

            "block_sep_spring_m"        : Eq(sp.Rational(1,2) * K * x**2,
                                            sp.Rational(1,2) *
                                            ((m * v1**2) * (m + M)) / (m * M)),

            "block_sep_spring_M"        : Eq(sp.Rational(1,2) * K * x**2,
                                            sp.Rational(1,2) *
                                            ((M * v2**2) * (m + M)) / (m * M)),

            # ── Block Bullet ────────────────────────────────────────
            "block_bullet_vcom"         : Eq(V_com, m * u / (m + M)),
            "block_bullet_angle"        : Eq(theta, sp.acos( # <--- Removed * 180 / sp.pi
                                            (2*g*l - V_com**2) / (2*g*l))),
            "block_bullet_height"       : Eq(h,     l * (1 - sp.cos(theta))), # <--- Removed * sp.pi/180

            # ── Coefficient of Restitution ──────────────────────────
            "coeff_restitution"         : Eq(e,     (v2 - v1) / (u1 - u2)),

            # ── Elastic Collision ───────────────────────────────────
            "elastic_KEi"               : Eq(KEi,   sp.Rational(1,2)*m1*u1**2 +
                                                    sp.Rational(1,2)*m2*u2**2),

            "elastic_pi"                : Eq(pi,    m1*u1 + m2*u2),

            "elastic_e"                 : Eq(e,     sp.Integer(1)),

            "elastic_E_stored"          : Eq(E,     (sp.Rational(1,2) * m1 * m2 *
                                                    (u1 - u2)**2) / (m1 + m2)),

            "elastic_KE_com"            : Eq(KE,    sp.Rational(1,2) * (m1 + m2) *
                                                    ((m1*u1 + m2*u2) / (m1 + m2))**2),

            "elastic_p_com"             : Eq(p,     (m1 + m2) *
                                                    ((m1*u1 + m2*u2) / (m1 + m2))),

            "elastic_KEf"               : Eq(KEf,   sp.Rational(1,2)*m1*v1**2 +
                                                    sp.Rational(1,2)*m2*v2**2),

            "elastic_pf"                : Eq(pf,    m1*v1 + m2*v2),

            # ── Inelastic Collision ─────────────────────────────────
            "inelastic_e"               : Eq(e,     sp.Integer(0)),

            "inelastic_KEi"             : Eq(KEi,   sp.Rational(1,2)*m1*u1**2 +
                                                    sp.Rational(1,2)*m2*u2**2),

            "inelastic_pi"              : Eq(pi,    m1*u1 + m2*u2),

            "inelastic_KE_com"          : Eq(KE,    sp.Rational(1,2) * (m1 + m2) *
                                                    ((m1*u1 + m2*u2) / (m1 + m2))**2),

            "inelastic_p_com"           : Eq(p,     (m1 + m2) *
                                                    ((m1*u1 + m2*u2) / (m1 + m2))),

            "inelastic_E_loss"          : Eq(E,     (sp.Rational(1,2) * m1 * m2 *
                                                    (u1 - u2)**2) / (m1 + m2)),

            "inelastic_KEf"             : Eq(KEf,   sp.Rational(1,2) * (m1 + m2) *
                                                    ((m1*u1 + m2*u2) / (m1 + m2))**2),

            "inelastic_pf"              : Eq(pf,    (m1 + m2) *
                                                    ((m1*u1 + m2*u2) / (m1 + m2))),

            # ── Velocity After Collision ────────────────────────────
            "vel_after_collision_v1"    : Eq(v1,    (((m1 - e*m2)*u1) +
                                                    ((1 + e)*m2*u2)) / (m1 + m2)),

            "vel_after_collision_v2"    : Eq(v2,    (((m2 - e*m1)*u2) +
                                                    ((1 + e)*m1*u1)) / (m1 + m2)),

            # ── Loss of Energy ──────────────────────────────────────
            "loss_of_energy"            : Eq(delta_KE, (sp.Rational(1,2) * m1 * m2 *
                                                    (u1 - u2)**2 * (1 - e**2)) / (m1 + m2)),

            # ── Bouncing Balls ──────────────────────────────────────
            "bounce_tn"                 : Eq(tn,    e**n * ti),
            "bounce_hn"                 : Eq(hn,    e**(2*n) * hi),
            "bounce_vreb"               : Eq(vreb,  e**n * u),

            "total_time_bounces"        : Eq(t,     (2 * u) / (g * (1 - e))),
            "total_distance_bounces"    : Eq(h,     (u**2 * (1 + e**2)) /
                                                    (2 * g * (1 - e**2))),

            # ── Oblique Collision (Horizontal) ──────────────────────
            "oblique_horizontal_v"      : Eq(v,     ((e**2 * u**2 *
                                                    sp.cos(theta)**2) + # <--- Removed * sp.pi/180
                                                    (u**2 *
                                                    sp.sin(theta)**2))**sp.Rational(1,2)), # <--- Removed * sp.pi/180

            "oblique_horizontal_alpha"  : Eq(alpha, sp.atan( # <--- Removed * 180 / sp.pi
                                                    sp.tan(theta) / e)), # <--- Removed * sp.pi/180

            # ── Projectile with Collision ───────────────────────────
            "proj_ti"                   : Eq(ti,    (2*u*sp.sin(theta)) / g), # <--- Removed * sp.pi/180
            "proj_hi"                   : Eq(hi,    (u**2 * sp.sin(theta)**2) / (2*g)), # <--- Removed * sp.pi/180
            "proj_rge"                  : Eq(rge,   (u**2 * sp.sin(2*theta)) / g), # <--- Removed * sp.pi/180
            "proj_tn"                   : Eq(tn,    e**n * ti),
            "proj_hn"                   : Eq(hn,    e**(2*n) * hi),
            "proj_rgen"                 : Eq(rgen,  e**n * rge),
            "proj_alpha"                : Eq(alpha, sp.atan(e**n * # <--- Removed (180/sp.pi) *
                                                    sp.tan(theta))), # <--- Removed * sp.pi/180

            # ── Oblique Collision on Incline ────────────────────────
            "oblique_incline_t"         : Eq(t,     (2*e*(2*g*h)**sp.Rational(1,2)) / g),
            "oblique_incline_Hmax"      : Eq(Hmax,  e**2 * h * sp.cos(theta)), # <--- Removed * sp.pi/180
            "oblique_incline_sx"        : Eq(sx,    ((2*g*h)**sp.Rational(1,2) *
                                                    sp.sin(theta) * # <--- Removed * sp.pi/180
                                                    (2*e*(2*g*h)**sp.Rational(1,2)/g)) +
                                                    (sp.Rational(1,2) * g *
                                                    sp.sin(theta) * # <--- Removed * sp.pi/180
                                                    (2*e*(2*g*h)**sp.Rational(1,2)/g)**2)),

            # ── Important Case ──────────────────────────────────────
            "imp_case_e"                : Eq(e,     sp.Integer(1)),
            "imp_case_dw"               : Eq(dw,    rge / 2),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "m"       : "kg",     "M"       : "kg",
            "m1"      : "kg",     "m2"      : "kg",
            "d"       : "m",      "x1"      : "m",
            "x2"      : "m",      "com"     : "m",
            "r"       : "m",      "h"       : "m",
            "ɵ"       : "rad",    "x"       : "m", # <--- Changed to rad
            "L"       : "m",      "l"       : "m",
            "X_com"   : "m",      "V_com"   : "m/s",
            "v"       : "m/s",    "u"       : "m/s",
            "v1"      : "m/s",    "v2"      : "m/s",
            "u1"      : "m/s",    "u2"      : "m/s",
            "v1c"     : "m/s",    "v2c"     : "m/s",
            "vreb"    : "m/s",    "g"       : "m/s²",
            "KE"      : "J",      "KEi"     : "J",
            "KEf"     : "J",      "E"       : "J",
            "△KE"     : "J",      "Hmax"    : "m",
            "p"       : "kgm/s",  "pi"      : "kgm/s",
            "pf"      : "kgm/s",  "p1c"     : "kgm/s",
            "p2c"     : "kgm/s",  "F1"      : "N",
            "F2"      : "N",      "F1c"     : "N",
            "F2c"     : "N",      "K"       : "kg/s²",
            "e"       : "",       "n"       : "",
            "theta"   : "rad",    "alpha"   : "rad", # <--- Changed to rad
            "t"       : "s",      "ti"      : "s",
            "tn"      : "s",      "hi"      : "m",
            "hn"      : "m",      "rge"     : "m",
            "rgen"    : "m",      "sx"      : "m",
            "dw"      : "m",
        }

        return SmartSolver.solve(formulas, known, find, units)
