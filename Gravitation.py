import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector

class Gravitation:
    F,m1,m2,G,r,d,x,L,T,I,M,R,lamda,theta,theta1,theta2,Ve,Vproj,Vinter,gh,gd,g,geff,h,depth,omega,U,V,ms,mp,rp,Ke,Pe,Te,Vorbit,v,gp,T1,T2,r1,r2,n,Va,Vp,e,a,m = symbols("F m1 m2 G r d x L T I M R lamda theta theta1 theta2 Ve Vproj Vinter gh gd g geff h depth omega U V ms mp rp Ke Pe Te Vorbit v gp T1 T2 r1 r2 n Va Vp e a m")
    Newton_law_of_Gravitation = Formula(
        Eq(F,(G*m1*m2)/(r**2)),
        {"F" : F , "G" : G , "m1" : m1 , "m2" : m2 , "r" : r},
        {"F" : "N" , "G" : "Nm²/Kg²" , "m1" : "Kg" , "m2" : "Kg" , "r" : "m"}
    )
    Null_Point = Formula(
        Eq(x,d/(sp.sqrt((m2/m1)) + 1)),
        {"d" : d , "x" : x , "m2" : m2 , "m1" : m1},
        {"d" : "m" , "x" : "m" , "m2" : "Kg" , "m1" : "Kg"}
    )
    Force_between_mass_and_rod = Formula(
        Eq(F,(G*m1*m2)/(d*(d+L))),
        {"F" : F , "G" : G , "m1" : m1 , "m2" : m2 , "d" : d , "L" : L},
        {"F" : "N" , "G" : "Nm²/Kg²" , "m1" : "Kg" , "m2" : "Kg" , "d" : "m" , "L" : "m"}
    )
    Force_and_Time_Period_between_mass_and_ring = Formula(
        [Eq(F,(G*m1*m2*d)/(((r**2) + (d**2))**sp.Rational(3,2))) , Eq(T , (2*sp.pi)*(((r**3)/(G*m2))**sp.Rational(1,2)))],
        {"F" : F , "G" : G , "m1" : m1 , "m2" : m2 , "d" : d , "r" : r , "T" : T},
        {"F" : "N" , "G" : "Nm²/Kg²" , "m1" : "Kg" , "m2" : "Kg" , "d" : "m" , "r" : "m" , "T" : "s"}
    )
    Force_and_Time_Period_between_two_masses_disc = Formula(
        [Eq(F, (2*G*m1*m2*x)/((((d/2)**2) + (x**2))**1.5)) , Eq(T , 2*sp.pi*(((((3*d**2)/8)**1.5)/(2*G*m2))**0.5))],
        {"F" : F , "G" : G , "m1" : m1 , "m2" : m2 , "x" : x ,"d" : d , "T" : T},
        {"F" : "N" , "G" : "Nm²/Kg²" , "m1" : "Kg" , "m2" : "Kg" , "x" : "m" ,"d" : "m" , "T" : "s"}
    )
    Force_and_Time_Period_between_three_masses_triangle = Formula(
        [
        Eq(F, (3*G*m1*m2*x) / ((d**2/3 + x**2)**sp.Rational(3,2))),
        Eq(T, 2*sp.pi * ((d**2/2)**sp.Rational(3,2) / (3*G*m2))**sp.Rational(1,2))
        ],
        {"F":F, "G":G, "m1":m1, "m2":m2, "x":x, "d":d, "T":T},
        {"F":"N", "G":"Nm²/Kg²", "m1":"Kg", "m2":"Kg", "x":"m", "d":"m", "T":"s"}
        )
    Gravitational_Field_Intensity_of_mass = Formula(
        Eq(I,(G*M)/(r**2)),
        {"I" : I , "G" : G , "M" : M , "r" : r},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )

    Gravitational_Field_Intensity_Rod = Formula(
        Eq(I,(G*M)/(d*(d+L))),
        {"I" : I , "G" : G , "M" : M , "d" : d , "L" : L},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "d" : "m" , "L" : "m"}
    )
    Gravitational_Field_Intensity_Ring = Formula(
        Eq(I,(G*M*x)/((r**2 + x**2)**(3/2))),
        {"I" : I , "G" : G , "M" : M , "r" : r , "x" : x},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m" , "x" : "m"}
    )
    Gravitational_Field_Intensity_Disc = Formula(
        Eq(I, (2*sp.pi*G*M*x/r**2)*(1 - x/sp.sqrt(x**2 + r**2))),
        {"I": I, "G": G, "M": M, "r": r, "x": x},
        {"I": "N/kg", "G": "Nm²/kg²", "M": "kg", "r": "m", "x": "m"}
    )
    Gravitational_Field_Intensity_Shell_Outside = Formula(
        Eq(I,(G*M)/(r**2)),
        {"I" : I , "G" : G , "M" : M , "r" : r},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )
    Gravitational_Field_Intensity_Shell_Surface = Formula(
        Eq(I,(G*M)/(r**2)),
        {"I" : I , "G" : G , "M" : M , "r" : r},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )
    Gravitational_Field_Intensity_Shell_Inside = Formula(
        Eq(I,0),
        {"I" : I },
        {"I" : "N/Kg"}
    )
    Gravitational_Field_Intensity_Sphere_Outside = Formula(
        Eq(I,(G*M)/(r**2)),
        {"I" : I , "G" : G , "M" : M , "r" : r},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )
    Gravitational_Field_Intensity_Sphere_Surface = Formula(
        Eq(I,(G*M)/(R**2)),
        {"I" : I , "G" : G , "M" : M , "R" : R},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Gravitational_Field_Intensity_Sphere_Inside = Formula(
        Eq(I,(G*M*r)/(R**3)),
        {"I" : I , "M" : M , "G" : G , "r" : r , "R" : R },
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m" , "R" : "m"}
    )
    Gravitational_Field_Intensity_Angle_Bisector_Ring = Formula(
        Eq(I , (2*G*lamda*sp.sin((theta/2)*sp.pi/180)/R)),
        {"I" : I , "G" : G , "lamda" : lamda , "theta" : theta , "R" : R},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "lamda" : "Kg/m" , "theta" : "deg" , "R" : "m"}
    )
    Gravitational_Field_Intensity_Angle_Bisector_Thread_Parallel = Formula(
        Eq(I , (G*lamda*(sp.sin(theta1*sp.pi/180) + sp.sin(theta2*sp.pi/180)))/R),
        {"I" : I , "G" : G , "lamda" : lamda , "theta1" : theta1 , "theta2" : theta2 , "R" : R},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "lamda" : "Kg/m" , "theta1" : "deg" ,"theta2" : "deg" , "R" : "m"}
    )
    Gravitational_Field_Intensity_Angle_Bisector_Thread_Perpendicular = Formula(
        Eq(I , sp.Abs(((G*lamda*(sp.cos(theta2*sp.pi/180) - sp.cos(theta1*sp.pi/180)))/R))),
        {"I" : I , "G" : G , "lamda" : lamda , "theta1" : theta1 , "theta2" : theta2 , "R" : R},
        {"I" : "N/Kg" , "G" : "Nm²/Kg²" , "lamda" : "Kg/m" , "theta1" : "deg" ,"theta2" : "deg" , "R" : "m"}
    )
    Escape_Velocity = Formula(
        Eq(Ve,sp.sqrt((2*G*M)/R)),
        {"Ve" : Ve , "G" : G , "M" : M , "R" : R},
        {"Ve" : "m/s" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Interstelllar_speed = Formula(
        Eq(Vinter,sp.sqrt((Vproj**2) - ((sp.sqrt(2*G*M/R))**2))),
        {"Vinter" : Vinter , "Vproj" : Vproj , "G" : G , "M" : M , "R" : R},
        {"Vinter" : "m/s" , "Vproj" : "m/s" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Accereleration_due_to_Gravity = Formula(
        Eq(g,G*M/R**2),
        {"g" : g , "G" : G , "M" : M , "R" : R},
        {"g" : "m/s²" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Variation_of_g_due_to_h = Formula(
        Eq(gh, g/((1 + (h/R))**2)),
        {"gh" : gh , "g" : g , "h" : h , "R" : R},
        {"gh" : "m/s²" , "g" : "m/s²" , "h" : "m" , "R" : "m"}
    )
    Variation_of_g_due_to_d = Formula(
        Eq(gd, g*(1 - (depth/R))),
        {"gd" : gd , "g" : g , "depth" : depth , "R" : R},
        {"gd" : "m/s²" , "g" : "m/s²" , "depth" : "m" , "R" : "m"}
    )
    Variation_of_g_due_to_Rotation_of_Earth = Formula(
        Eq(geff , g - R*(omega**2)*sp.cos(lamda*sp.pi/180)),
        {"geff" : geff , "g" : g , "R" : R , "omega" : omega , "lamda" : lamda},
        {"geff" : "m/s²" , "g" : "m/s²" , "R" : "Km" , "omega" : "s⁻¹" , "lamda" : "deg"}
    )
    Time_period_of_particle_at_centre_of_earth_displaced = Formula(
        Eq(T,2*sp.pi*sp.sqrt(((R**3/(G*M))))),
        {"T" : T , "G" : G , "M" : M , "R" : R},
        {"T" : "s" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Gravitational_Potential_Energy = Formula(
        Eq(U,-G*M*m/r),
        {"U" : U , "G" : G , "M" : M , "m" : m , "r" : r},
        {"U" : "J" , "G" : "Nm²/Kg²" , "M" : "Kg" , "m" : "Kg" , "r" : "m"}
    )
    Gravitational_Potential_of_mass = Formula(
        Eq(V,-G*M/r),
        {"V" : V , "G" : G , "M" : M , "r" : r},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )
    Gravitational_Potential_Rod = Formula(
        Eq(V,-(G*M*log((d+L)/d))/L),
        {"V" : V , "G" : G , "M" : M , "d" : d , "L" : L},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "d" : "m" , "L" : "m"}
    )
    Gravitational_Potential_Ring = Formula(
        Eq(V , -((G*M)/(sp.sqrt(R**2 + x**2)))),
        {"V" : V , "G" : G , "M" : M , "R" : R , "x" : x},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m" , "x" : "m"}
    )
    Gravitational_Potential_Disc = Formula(
        Eq(V, -(2*G*M/R**2)*(sp.sqrt(R**2 + x**2) - x)),
        {"V": V, "G": G, "M": M, "R": R, "x": x},
        {"V": "J/kg", "G": "Nm²/kg²", "M": "kg", "R": "m", "x": "m"}
    )
    Gravitational_Potential_Shell_outside = Formula(
        Eq(V,-(G*M)/r),
        {"V" : V , "G" : G , "M" : M , "r" : r},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )
    Gravitational_Potential_Shell_surface = Formula(
        Eq(V,-(G*M)/R),
        {"V" : V , "G" : G , "M" : M , "R" : R},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Gravitational_Potential_Shell_inside = Formula(
        Eq(V,-(G*M)/R),
        {"V" : V , "G" : G , "M" : M , "R" : R},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Gravitational_Potential_Sphere_outside = Formula(
        Eq(V,-(G*M)/r),
        {"V" : V , "G" : G , "M" : M , "r" : r},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "r" : "m"}
    )
    Gravitational_Potential_Sphere_surface = Formula(
        Eq(V,-(G*M)/R),
        {"V" : V , "G" : G , "M" : M , "R" : R},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Gravitational_Potential_Sphere_inside = Formula(
        Eq(V,-(3*G*M)/(2*R)),
        {"V" : V , "G" : G , "M" : M , "R" : R},
        {"V" : "J/Kg" , "G" : "Nm²/Kg²" , "M" : "Kg" , "R" : "m"}
    )
    Time_Period_of_mass = Formula(
        Eq(T , 2*(sp.pi)*sp.sqrt((R**3)/(G*M))),
        {"T" : T , "R" : R , "G" : G , "M" : M},
        {"T" : "s" , "R" : "m" , "G" : "Nm²/Kg²" , "M" : "Kg"}
    )
    Time_Period_of_Infinite_Wire = Formula(
        [Eq(F , 2*G*lamda*m/r) , Eq(T , 2*sp.pi*(sp.sqrt((r**2)/(2*G*lamda))))],
        {"F" : F , "T" : T , "lamda" : lamda , "G" : G , "m" : m , "r" : r},
        {"F" : "N" , "T" : "s" , "lamda" : "Kg/m" , "G" : "Nm²/Kg²" , "m" : "Kg" , "r" : "m"}
    )
    g_on_other_planet = Formula(
        Eq(gp,G*mp/(rp**2)),
        {"gp" : gp , "G" : G , "mp" : mp , "rp" : rp},
        {"gp" : "m/s²" , "G" : "Nm²/Kg²" , "mp" : "Kg" , "rp" : "m"}
    )
    Orbital_Velocity_of_Satellite = Formula(
        Eq(Vorbit , sp.sqrt((G*mp)/(rp+h))),
        {"Vorbit" : Vorbit , "G" : G , "mp" : mp , "rp" : rp , "h" : h},
        {"Vorbit" : "m/s" , "G" : "Nm²/Kg²" , "mp" : "Kg" , "rp" : "m" , "h" : "m"}
    )
    Time_Period_of_Satellite = Formula(
        Eq(T , 2 * sp.pi * sp.sqrt(((rp+h)**3)/(G*mp))),
        {"T" : T , "rp" : rp , "h" : h , "G" : G , "mp" : mp},
        {"T" : "s" , "rp" : "m" , "h" : "m" , "G" : "Nm²/Kg²" , "mp" : "Kg"}
    )
    Energy_of_Satellite = Formula(
        [Eq(Ke , (G*mp*ms)/(2*(rp+h))) , Eq(Pe , -(G*mp*ms)/((rp+h))) , Eq(Te , -(G*mp*ms)/(2*(rp+h)))],
        {"Ke" : Ke , "Pe" : Pe , "Te" : Te , "mp" : mp , "rp" : rp , "ms" : ms , "G" : G , "h" : h},
        {"Ke" : "J" , "Pe" : "J" , "Te" : "J" , "mp" : "Kg" , "rp" : "m" , "ms" : "Kg" , "G" : "Nm²/Kg²" , "h" : "m"}
    )
    Kepler_3rd_law = Formula(
        Eq(T1/T2 , (r1**((n+1)/2))/(r2**((n+1)/2))),
        {"T1" : T1 , "T2" : T2 , "r1" : r1 , "r2" : r2 , "n" : n},
        {"T1" : "s" , "T2" : "s" , "r1" : "m" , "r2" : "m" , "n" : ""}
    )
    Velocity_of_Aphelion = Formula(
        Eq(Va , sp.sqrt((G*M*(1-e))/(a*(1+e)))),
        {"Va" : Va , "G" : G , "M" : M , "e" : e , "a" : a},
        {"Va" : "m/s" , "G" : "Nm²/Kg²" , "M" : "Kg" , "e" : "" , "a" : "m"}
    )
    Velocity_of_Perihelion = Formula(
        Eq(Vp , sp.sqrt((G*M*(1+e))/(a*(1-e)))),
        {"Vp" : Vp , "G" : G , "M" : M , "e" : e , "a" : a},
        {"Vp" : "m/s" , "G" : "Nm²/Kg²" , "M" : "Kg" , "e" : "" , "a" : "m"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Gravitation - ALL FORMULAS.
        Auto-chains all formulas to solve complex problems.
        Fixes: symbol conflicts, chaining issues, missing formulas.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (F, m1, m2, G, r, d, x, L, T, I, M, R, lamda, lat,
        theta, theta1, theta2, Ve, Vproj, Vinter, gh, gd, g,
        geff, h, depth, omega, U, V, ms, mp, rp, Ke, Pe, Te,
        Vorbit, v, gp, T1, T2, r1, r2, n, Va, Vp, e, a, m,
        r_in, r_out) = symbols(
            "F m1 m2 G r d x L T I M R lamda lat "
            "theta theta1 theta2 Ve Vproj Vinter gh gd g "
            "geff h depth omega U V ms mp rp Ke Pe Te "
            "Vorbit v gp T1 T2 r1 r2 n Va Vp e a m "
            "r_in r_out"
        )

        # ── Formulas Dictionary ─────────────────────────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── NEWTON'S LAW OF GRAVITATION ─────────────────────────
            # ════════════════════════════════════════════════════════

            "newton_law_gravitation"
            : Eq(F, (G * m1 * m2) / (r ** 2)),

            # ════════════════════════════════════════════════════════
            # ── NULL POINT ──────────────────────────────────────────
            # ════════════════════════════════════════════════════════

            # x = distance from m1 where gravitational field = 0
            "null_point"
            : Eq(x, d / (sp.sqrt(m2 / m1) + 1)),

            # ════════════════════════════════════════════════════════
            # ── FORCE: MASS & ROD ───────────────────────────────────
            # ════════════════════════════════════════════════════════

            # d = distance from mass to near end of rod
            # L = length of rod
            "force_mass_rod"
            : Eq(F, (G * m1 * m2) / (d * (d + L))),

            # ════════════════════════════════════════════════════════
            # ── FORCE & TIME PERIOD: MASS & RING ────────────────────
            # ════════════════════════════════════════════════════════

            # d = axial distance, r = radius of ring
            "force_mass_ring"
            : Eq(F, (G * m1 * m2 * d) /
                ((r ** 2 + d ** 2) ** sp.Rational(3, 2))),

            # Time period for stable orbit around ring
            # (at d = r/√2, equilibrium point)
            "time_period_ring"
            : Eq(T, 2 * sp.pi *
                ((r ** 3 / (G * m2)) ** sp.Rational(1, 2))),

            # ════════════════════════════════════════════════════════
            # ── FORCE & TIME PERIOD: MASS & DISC ────────────────────
            # ════════════════════════════════════════════════════════

            # d = diameter of disc, x = axial distance from disc
            "force_mass_disc"
            : Eq(F, (2 * G * m1 * m2 * x) /
                (((d / 2) ** 2 + x ** 2) ** sp.Rational(3, 2))),

            # Equilibrium at x = d/(2√2), T formula for disc
            "time_period_disc"
            : Eq(T, 2 * sp.pi *
                (((3 * d ** 2 / 8) ** sp.Rational(3, 2) /
                (2 * G * m2)) ** sp.Rational(1, 2))),

            # ════════════════════════════════════════════════════════
            # ── FORCE & TIME PERIOD: MASS & EQUILATERAL TRIANGLE ────
            # ════════════════════════════════════════════════════════

            # d = side of triangle, x = axial distance
            "force_mass_triangle"
            : Eq(F, (3 * G * m1 * m2 * x) /
                ((d ** 2 / 3 + x ** 2) ** sp.Rational(3, 2))),

            "time_period_triangle"
            : Eq(T, 2 * sp.pi *
                (((d ** 2 / 2) ** sp.Rational(3, 2) /
                (3 * G * m2)) ** sp.Rational(1, 2))),

            # ════════════════════════════════════════════════════════
            # ── GRAVITATIONAL FIELD INTENSITY ───────────────────────
            # ════════════════════════════════════════════════════════

            # Point mass / outside shell / outside sphere (r > R)
            "gfi_point_mass"
            : Eq(I, (G * M) / (r ** 2)),

            # Rod: d = distance to near end, L = length
            "gfi_rod"
            : Eq(I, (G * M) / (d * (d + L))),

            # Ring: r = ring radius, x = axial distance
            "gfi_ring"
            : Eq(I, (G * M * x) /
                ((r ** 2 + x ** 2) ** sp.Rational(3, 2))),

            # Disc: r = disc radius, x = axial distance
            "gfi_disc"
            : Eq(I, (2 * sp.pi * G * M * x / r ** 2) *
                (1 - x / sp.sqrt(x ** 2 + r ** 2))),

            # Shell: outside (r_out > R)
            "gfi_shell_outside"
            : Eq(I, (G * M) / (r_out ** 2)),

            # Shell: on surface (r_out = R)
            "gfi_shell_surface"
            : Eq(I, (G * M) / (R ** 2)),

            # Shell: inside = 0
            "gfi_shell_inside"
            : Eq(I, sp.Integer(0)),

            # Solid Sphere: outside (r_out > R)
            "gfi_sphere_outside"
            : Eq(I, (G * M) / (r_out ** 2)),

            # Solid Sphere: on surface
            "gfi_sphere_surface"
            : Eq(I, (G * M) / (R ** 2)),

            # Solid Sphere: inside (r_in < R)
            "gfi_sphere_inside"
            : Eq(I, (G * M * r_in) / (R ** 3)),

            # Arc: lamda = linear mass density, theta = angle (deg)
            # R = radius of arc
            "gfi_angle_bisector_ring"
            : Eq(I, (2 * G * lamda *
                sp.sin((theta / 2) * sp.pi / 180)) / R),

            # Finite wire: parallel component
            # theta1, theta2 = angles from perpendicular
            "gfi_thread_parallel"
            : Eq(I, (G * lamda *
                (sp.sin(theta1 * sp.pi / 180) +
                sp.sin(theta2 * sp.pi / 180))) / R),

            # Finite wire: perpendicular component
            "gfi_thread_perpendicular"
            : Eq(I, sp.Abs(
                (G * lamda *
                (sp.cos(theta2 * sp.pi / 180) -
                sp.cos(theta1 * sp.pi / 180))) / R)),

            # ════════════════════════════════════════════════════════
            # ── ESCAPE VELOCITY & INTERSTELLAR SPEED ────────────────
            # ════════════════════════════════════════════════════════

            "escape_velocity"
            : Eq(Ve, sp.sqrt((2 * G * M) / R)),

            # Speed remaining after escaping gravity well
            "interstellar_speed"
            : Eq(Vinter, sp.sqrt(
                Vproj ** 2 - (2 * G * M / R))),

            # ════════════════════════════════════════════════════════
            # ── ACCELERATION DUE TO GRAVITY ─────────────────────────
            # ════════════════════════════════════════════════════════

            "acceleration_due_to_gravity"
            : Eq(g, (G * M) / R ** 2),

            # g at height h above surface
            "variation_g_height"
            : Eq(gh, g / ((1 + h / R) ** 2)),

            # Approximate: g at small height h << R
            "variation_g_height_approx"
            : Eq(gh, g * (1 - (2 * h / R))),

            # g at depth below surface
            "variation_g_depth"
            : Eq(gd, g * (1 - (depth / R))),

            # g_eff due to Earth's rotation
            # lat = geographic latitude (deg) [separate from lamda]
            "variation_g_rotation"
            : Eq(geff, g - R * omega ** 2 *
                sp.cos(lat * sp.pi / 180)),

            # ════════════════════════════════════════════════════════
            # ── TIME PERIOD: PARTICLE THROUGH EARTH TUNNEL ──────────
            # ════════════════════════════════════════════════════════

            "time_period_particle_centre_earth"
            : Eq(T, 2 * sp.pi * sp.sqrt(R ** 3 / (G * M))),

            # ════════════════════════════════════════════════════════
            # ── GRAVITATIONAL POTENTIAL ENERGY ──────────────────────
            # ════════════════════════════════════════════════════════

            "gravitational_potential_energy"
            : Eq(U, -(G * M * m) / r),

            # ════════════════════════════════════════════════════════
            # ── GRAVITATIONAL POTENTIAL ─────────────────────────────
            # ════════════════════════════════════════════════════════

            # Point mass (outside)
            "gravitational_potential_point"
            : Eq(V, -(G * M) / r),

            # Rod: d = dist to near end, L = length
            "gravitational_potential_rod"
            : Eq(V, -(G * M * sp.log((d + L) / d)) / L),

            # Ring: R = ring radius, x = axial distance
            "gravitational_potential_ring"
            : Eq(V, -((G * M) / sp.sqrt(R ** 2 + x ** 2))),

            # Disc: R = disc radius, x = axial distance
            "gravitational_potential_disc"
            : Eq(V, -(2 * G * M / R ** 2) *
                (sp.sqrt(R ** 2 + x ** 2) - x)),

            # Shell: outside (use r_out > R)
            "gravitational_potential_shell_outside"
            : Eq(V, -(G * M) / r_out),

            # Shell: on surface or inside (constant = -GM/R)
            "gravitational_potential_shell_surface_inside"
            : Eq(V, -(G * M) / R),

            # Sphere: outside (use r_out > R)
            "gravitational_potential_sphere_outside"
            : Eq(V, -(G * M) / r_out),

            # Sphere: on surface
            "gravitational_potential_sphere_surface"
            : Eq(V, -(G * M) / R),

            # Sphere: inside — note at centre V = -3GM/2R
            "gravitational_potential_sphere_inside"
            : Eq(V, -(G * M / (2 * R ** 3)) *
                (3 * R ** 2 - r_in ** 2)),

            # ════════════════════════════════════════════════════════
            # ── TIME PERIOD: GENERAL CIRCULAR ORBIT ─────────────────
            # ════════════════════════════════════════════════════════

            # R = orbital radius, M = central mass
            "time_period_circular_orbit"
            : Eq(T, 2 * sp.pi * sp.sqrt(R ** 3 / (G * M))),

            # ════════════════════════════════════════════════════════
            # ── INFINITE WIRE ───────────────────────────────────────
            # ════════════════════════════════════════════════════════

            # F on mass m at distance r from infinite wire
            "force_infinite_wire"
            : Eq(F, (2 * G * lamda * m) / r),

            # Time period of oscillation around infinite wire
            "time_period_infinite_wire"
            : Eq(T, 2 * sp.pi *
                sp.sqrt(r ** 2 / (2 * G * lamda))),

            # ════════════════════════════════════════════════════════
            # ── GRAVITY ON OTHER PLANET ─────────────────────────────
            # ════════════════════════════════════════════════════════

            "g_on_other_planet"
            : Eq(gp, (G * mp) / (rp ** 2)),

            # ════════════════════════════════════════════════════════
            # ── SATELLITE MECHANICS ─────────────────────────────────
            # ════════════════════════════════════════════════════════

            # Orbital velocity at height h above planet of radius rp
            "orbital_velocity_satellite"
            : Eq(Vorbit, sp.sqrt((G * mp) / (rp + h))),

            # Time period of satellite
            "time_period_satellite"
            : Eq(T, 2 * sp.pi *
                sp.sqrt((rp + h) ** 3 / (G * mp))),

            # Kinetic energy of satellite (mass ms)
            "kinetic_energy_satellite"
            : Eq(Ke, (G * mp * ms) / (2 * (rp + h))),

            # Potential energy of satellite
            "potential_energy_satellite"
            : Eq(Pe, -(G * mp * ms) / (rp + h)),

            # Total mechanical energy of satellite
            "total_energy_satellite"
            : Eq(Te, -(G * mp * ms) / (2 * (rp + h))),

            # Relation: Te = -Ke = Pe/2
            "energy_relation_Te_Ke"
            : Eq(Te, -Ke),

            "energy_relation_Pe_Ke"
            : Eq(Pe, -2 * Ke),

            "energy_relation_Te_Pe"
            : Eq(Te, Pe / 2),

            # ════════════════════════════════════════════════════════
            # ── KEPLER'S LAWS ───────────────────────────════════════
            # ════════════════════════════════════════════════════════

            # Kepler's 3rd law (generalised for force ∝ r^n)
            # Standard: n=2, gives T² ∝ r³
            "kepler_3rd_law_ratio"
            : Eq(T1 / T2,
                (r1 ** sp.Rational(3, 2)) /
                (r2 ** sp.Rational(3, 2))),

            # Generalised Kepler's 3rd law
            "kepler_3rd_law_general"
            : Eq(T1 / T2,
                (r1 ** ((n + 1) / 2)) /
                (r2 ** ((n + 1) / 2))),

            # T² ∝ a³ (a = semi-major axis)
            "kepler_3rd_law_T1"
            : Eq(T1 ** 2,
                (4 * sp.pi ** 2 * r1 ** 3) / (G * M)),

            "kepler_3rd_law_T2"
            : Eq(T2 ** 2,
                (4 * sp.pi ** 2 * r2 ** 3) / (G * M)),

            # ════════════════════════════════════════════════════════
            # ── ELLIPTICAL ORBITS ───────────────────────────────────
            # ════════════════════════════════════════════════════════

            # e = eccentricity, a = semi-major axis
            # Velocity at aphelion (farthest point)
            "velocity_aphelion"
            : Eq(Va, sp.sqrt(
                (G * M * (1 - e)) / (a * (1 + e)))),

            # Velocity at perihelion (nearest point)
            "velocity_perihelion"
            : Eq(Vp, sp.sqrt(
                (G * M * (1 + e)) / (a * (1 - e)))),

            # Conservation of angular momentum: Va * ra = Vp * rp
            # ra = a(1+e), rp_dist = a(1-e)
            "angular_momentum_ellipse"
            : Eq(Va * (a * (1 + e)),
                Vp * (a * (1 - e))),

            # Energy conservation in ellipse
            "energy_ellipse"
            : Eq(-(G * M) / (2 * a),
                sp.Rational(1, 2) * Va ** 2 -
                (G * M) / (a * (1 + e))),

            # Time period of elliptical orbit
            "time_period_ellipse"
            : Eq(T, 2 * sp.pi *
                sp.sqrt(a ** 3 / (G * M))),

            # ════════════════════════════════════════════════════════
            # ── BINDING ENERGY ──────────────────────────────────────
            # ════════════════════════════════════════════════════════

            # Binding energy of satellite = -Te = +GM*ms/(2*(rp+h))
            "binding_energy_satellite"
            : Eq(U, (G * mp * ms) / (2 * (rp + h))),

            # Binding energy of object on planet surface
            "binding_energy_surface"
            : Eq(U, (G * M * m) / R),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "F"       : "N",
            "m"       : "Kg",
            "m1"      : "Kg",
            "m2"      : "Kg",
            "M"       : "Kg",
            "ms"      : "Kg",
            "mp"      : "Kg",
            "G"       : "Nm²/Kg²",
            "r"       : "m",
            "r_in"    : "m",
            "r_out"   : "m",
            "r1"      : "m",
            "r2"      : "m",
            "rp"      : "m",
            "R"       : "m",
            "d"       : "m",
            "x"       : "m",
            "L"       : "m",
            "h"       : "m",
            "depth"   : "m",
            "a"       : "m",
            "T"       : "s",
            "T1"      : "s",
            "T2"      : "s",
            "I"       : "N/Kg",
            "V"       : "J/Kg",
            "U"       : "J",
            "Ke"      : "J",
            "Pe"      : "J",
            "Te"      : "J",
            "g"       : "m/s²",
            "gh"      : "m/s²",
            "gd"      : "m/s²",
            "geff"    : "m/s²",
            "gp"      : "m/s²",
            "Ve"      : "m/s",
            "Vproj"   : "m/s",
            "Vinter"  : "m/s",
            "Vorbit"  : "m/s",
            "Va"      : "m/s",
            "Vp"      : "m/s",
            "v"       : "m/s",
            "omega"   : "s⁻¹",
            "lamda"   : "Kg/m",
            "lat"     : "deg",
            "theta"   : "deg",
            "theta1"  : "deg",
            "theta2"  : "deg",
            "e"       : "",
            "n"       : "",
        }

        return SmartSolver.solve(formulas, known, find, units)