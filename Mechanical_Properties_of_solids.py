import sympy as sp
from sympy import symbols , Eq
from core import Formula, SmartSolver

class Mechanical_Properties_of_solids:

    F,A,S,Sc,Se,Sv,LSt,LStc,LStt,VSt,VStc,VSte,SSt,E,Y,B,G,L,delta_l,V,delta_V,St,x,r,k,T,m,U,delta_T,alpha,sigma,d,delta_d = symbols("F A S Sc Se Sv LSt LStc LStt VSt VStc VSte SSt E Y B G L △L V △V St x r k T m U △T alpha sigma d △d")

    stress = Formula(
        Eq(S,F/A),
        {"S" : S , "F" : F , "A" : A},
        {"S" : "N/m²" , "F" : "N" , "A" : "m²"}
    )
    Normal_stress = Formula(
        [Eq(Sc,F/A) , Eq(Se,F/A) , Eq(Sv,F/A)],
        {"Sc" : Sc , "F" : F , "A" : A , "Se" : Se , "Sv" : Sv},
        {"Sc" : "N/m²" , "F" : "N" , "A" : "m²" , "Se" : "N/m²" , "Sv" : "N/m²"}
    )
    Longitudnal_Strain = Formula(
        [Eq(LSt,delta_l/L) , Eq(LStc,-delta_l/L) , Eq(LStt,delta_l/L)],
        {"LSt" : LSt , "LStc" : LStc , "LStt" : LStt , "△L" : delta_l , "L" : L},
        {"LSt" : "" , "LStc" : "" , "LStt" : "" , "△L" : "m" , "L" : "m"}
    )
    Volumetric_Strain = Formula(
        [Eq(VSt,delta_V/V) , Eq(VStc,-delta_V/V) , Eq(VSte,delta_V/V)],
        {"VSt" : VSt , "VStc" : VStc , "VSte" : VSte , "△V" : delta_V , "V" : V},
        {"VSt" : "" , "VStc" : "" , "VSte" : "" , "△V" : "m³" , "V" : "m³"}
    )
    Shear_Strain = Formula(
        Eq(SSt,x/r),
        {"SSt" : SSt , "x" : x , "r" : r},
        {"SSt" : "" , "x" : "m" , "r" : "m"}
    )
    Modulus_of_Elasticity = Formula(
        Eq(E,S/St),
        {"E" : E , "S" : S , "St" : St},
        {"E" : "N/m²" , "S" : "N/m²" , "St" : ""}
    )
    Young_Modulus = Formula(
        Eq(Y,(F*L)/(delta_l*A)),
        {"F" : F , "L" : L , "△L" : delta_l , "A" : A , "Y" : Y},
        {"F" : "N" , "L" : "m" , "△L" : "m" , "A" : "m²" , "Y" : "N/m²"}
    )
    Bulk_Modulus = Formula(
        Eq(B,(F*V)/(A*delta_V)),
        {"B" : B , "F" : F , "V" : V , "A" : A , "△V" : delta_V},
        {"B" : "N/m²" , "F" : "N" , "V" : "m³" , "A" : "m²" , "△V" : "m³"}
    )
    Shear_Modulus = Formula(
        Eq(G,(F*r)/(A*x)),
        {"G" : G , "F" : F , "r" : r , "A" : A , "x" : x},
        {"G" : "N/m²" , "F" : "N" , "r" : "m" , "A" : "m²" , "x" : "m"}
    )
    Spring_of_equivalent_of_rod = Formula(
        [Eq(F,(Y*A*delta_l)/(L)) , Eq(k , (Y*A)/L) , Eq(T , (2*sp.pi)*(((m*L)/(Y*A))**0.5))],
        {"F" : F , "Y" : Y , "A" : A , "△L" : delta_l , "k" : k , "L" : L , "m" : m , "T" : T},
        {"F" : "N" , "Y" : "N/m²" , "A" : "m²" , "△L" : "m" , "k" : "N/m" , "L" : "m" , "m" : "Kg" , "T" : "s"}
    )
    Energy_Density = Formula(
        [Eq(U,0.5*S*St) , Eq(U , (0.5*(F*delta_l))/(A*L)) , Eq(U , 0.5*Y*(St**2)) , Eq(U , (0.5 * (S**2))/Y)],
        {"U" : U , "△L" : delta_l , "S" : S , "St" : St , "Y" : Y , "F" : F , "A" : A , "L" : L},
        {"U" : "J/m³" , "△L" : "m" , "S" : "N/m²" , "St" : "" , "Y" : "N/m²" , "F" : "N" , "A" : "m²" , "L" : "m"}
    )
    Thermal_Stress = Formula(
        [Eq(S , Y*alpha*delta_T) , Eq(F , Y*alpha*A*delta_T)],
        {"Y" : Y , "F" : F , "alpha" : alpha , "S" : S , "△T" : delta_T , "A" : A},
        {"Y" : "N/m²" , "F" : "N" , "alpha" : "K⁻¹" , "S" : "N/m²" , "△T" : "K" , "A" : "m²"}
    )
    Poisson_Ratio = Formula(
        [Eq(sigma , -((delta_d*L)/(d*delta_l))) , Eq(Y , 2*G*(1+sigma)) , Eq(Y , 3*B*(1-(2*sigma)))],
        {"sigma" : sigma , "△d" : delta_d , "△L" : delta_l , "d" : d , "L" : L , "B" : B , "G" : G , "Y" : Y},
        {"sigma" : "" , "△d" : "m" , "△L" : "m" , "d" : "m" , "L" : "m" , "B" : "N/m²" , "G" : "N/m²" , "Y" : "N/m²"}
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Mechanical Properties of Solids - ALL FORMULAS.
        Auto-chains all formulas to solve complex problems.
        """

        import sympy as sp
        from sympy import pi, I

        # ── Symbol Definitions ──────────────────────────────────────
        (F, A, S, Sc, Se, Sv, LSt, LStc, LStt, VSt, VStc, VSte,
        SSt, E, Y, B, G, L, delta_l, V, delta_V, St, x, r, k, T, m,
        U, delta_T, alpha, sigma, d, delta_d) = sp.symbols(
            "F A S Sc Se Sv LSt LStc LStt VSt VStc VSte "
            "SSt E Y B G L △L V △V St x r k T m "
            "U △T alpha sigma d △d"
        )

        # ── Formulas Dictionary ─────────────────────────────────────
        formulas = {

            # ── Stress ──────────────────────────────────────────────
            "stress"                       : sp.Eq(S, F/A),
            "normal_stress_compression"    : sp.Eq(Sc, F/A),
            "normal_stress_extension"      : sp.Eq(Se, F/A),
            "normal_stress_volume"         : sp.Eq(Sv, F/A),

            # ── Longitudinal Strain ─────────────────────────────────
            "longitudinal_strain"          : sp.Eq(LSt, delta_l/L),
            "longitudinal_strain_compress" : sp.Eq(LStc, -delta_l/L),
            "longitudinal_strain_tension"  : sp.Eq(LStt, delta_l/L),

            # ── Volumetric Strain ───────────────────────────────────
            "volumetric_strain"            : sp.Eq(VSt, delta_V/V),
            "volumetric_strain_compress"   : sp.Eq(VStc, -delta_V/V),
            "volumetric_strain_extension"  : sp.Eq(VSte, delta_V/V),

            # ── Shear Strain ────────────────────────────────────────
            "shear_strain"                 : sp.Eq(SSt, x/r),

            # ── Modulus of Elasticity ───────────────────────────────
            "modulus_of_elasticity"        : sp.Eq(E, S/St),

            # ── Young's Modulus ─────────────────────────────────────
            "youngs_modulus"               : sp.Eq(Y, (F*L)/(delta_l*A)),

            # ── Bulk Modulus ────────────────────────────────────────
            "bulk_modulus"                 : sp.Eq(B, (F*V)/(A*delta_V)),

            # ── Shear Modulus ───────────────────────────────────────
            "shear_modulus"                : sp.Eq(G, (F*r)/(A*x)),

            # ── Spring Equivalent ───────────────────────────────────
            "spring_force"                 : sp.Eq(F, (Y*A*delta_l)/L),
            "spring_constant"              : sp.Eq(k, (Y*A)/L),
            "spring_time_period"           : sp.Eq(T, 2*pi*((m*L)/(Y*A))**sp.Rational(1,2)),

            # ── Energy Density ──────────────────────────────────────
            "energy_density_stress_strain" : sp.Eq(U, sp.Rational(1,2)*S*St),
            "energy_density_force"         : sp.Eq(U, (sp.Rational(1,2)*F*delta_l)/(A*L)),
            "energy_density_young"         : sp.Eq(U, sp.Rational(1,2)*Y*(St**2)),
            "energy_density_stress_modulus": sp.Eq(U, (sp.Rational(1,2)*S**2)/Y),

            # ── Thermal Expansion ───────────────────────────────────
            "linear_thermal_expansion"     : sp.Eq(delta_l, alpha*L*delta_T),

            # ── Thermal Stress ──────────────────────────────────────
            "thermal_stress"               : sp.Eq(S, Y*alpha*delta_T),
            "thermal_force"                : sp.Eq(F, Y*alpha*A*delta_T),

            # ── Poisson's Ratio ─────────────────────────────────────
            "poissons_ratio"               : sp.Eq(sigma, -((delta_d*L)/(d*delta_l))),
            "young_shear_relation"         : sp.Eq(Y, 2*G*(1 + sigma)),
            "young_bulk_relation"          : sp.Eq(Y, 3*B*(1 - 2*sigma)),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "F"      : "N",
            "A"      : "m²",
            "S"      : "N/m²",
            "Sc"     : "N/m²",
            "Se"     : "N/m²",
            "Sv"     : "N/m²",
            "LSt"    : "",
            "LStc"   : "",
            "LStt"   : "",
            "VSt"    : "",
            "VStc"   : "",
            "VSte"   : "",
            "SSt"    : "",
            "E"      : "N/m²",
            "Y"      : "N/m²",
            "B"      : "N/m²",
            "G"      : "N/m²",
            "L"      : "m",
            "△L"     : "m",
            "V"      : "m³",
            "△V"     : "m³",
            "St"     : "",
            "x"      : "m",
            "r"      : "m",
            "k"      : "N/m",
            "T"      : "s",
            "m"      : "Kg",
            "U"      : "J/m³",
            "△T"     : "K",
            "alpha"  : "K⁻¹",
            "sigma"  : "",
            "d"      : "m",
            "△d"     : "m",
        }

        return SmartSolver.solve(formulas, known, find, units)