import sympy as sp
from sympy import symbols, Eq, diff, integrate,pi,Abs,log
from core import Formula, SmartSolver, Calculus, Vector
import math

subs = "₁₂₃₄₅₆₇₈₉"
class Rotational_Motion:
    I,M,L,theta,R,H,I_new,I_com,h,Ix,Iy,Iz,B,I1,I2,I3,k,torque,r,F,alpha,Ke,omega,R1,R2,omega1,omega2,Ang_P,p,Lf,Li,Kei,Kef,delta_K,m,v,vcom,v_top,v_bot,a,f,us,t,g,Ke_trans,Ke_rot,Total_Ke = symbols("I M L theta R H I_new I_com h Ix Iy Iz B I1 I2 I3 k torque r F alpha Ke omega R1 R2 omega1 omega2 Ang_P p Lf Li Kei Kef delta_K m v vcom v_top v_bot a f us t g Ke_trans Ke_rot Total_Ke")
    @staticmethod
    def Moment_of_Inertia_discrete_bodies(m,r):
        print("\n📝Given\n")
        if m is None:
            raise ValueError("List of Mass Cannot be Empty")
        if r is None:
            raise ValueError("List of r Cannot be Empty")
        if len(m)!=len(r):
            raise ValueError("List of Mass and List of r is not same")
        for i in range(len(m)):
            print(f"m{subs[i]} = {m[i]} kg")
        for i in range(len(r)):
            print(f"r{subs[i]} = {r[i]} m")
        
        print("\n📐Formula\n")
        n = " + ".join([f"m{subs[i]}*r{subs[i]}²"for i in range(len(m))])
        print(f"I = {n}")
        print("\n🔄️Substitution\n")
        num = " + ".join([f"{m}*{r}²"for m,r in zip(m,r)])
        print(f"I = {num}")
        num_next = " + ".join([f"{m}*{r**2}"for m,r in zip(m,r)])
        print(f"I = {num_next}")
        num_nxt = " + ".join([f"{m*(r**2)}" for m,r in zip(m,r)])
        print(f"I = {num_nxt}")
        ans_num = sum(m*(r**2) for m,r in zip(m,r))
        print("\n📄Result\n")
        print(f"I = {ans_num} kg∙m²")
        return ans_num

    @staticmethod
    def Moment_of_Inertia_continuous_1D(lamda, r, var, limits):
        print("\n📝Given\n")
        print(f"Linear Mass Density (λ) = {lamda}")
        print(f"Distance from axis (r) = {r}")
        print(f"Limits = from {limits[0]} to {limits[1]}")
        
        print("\n📐Formula\n")
        print("I = ∫ r² dm")
        print("I = ∫ r² λ d{}".format(var))
        
        print("\n🔄️Substitution\n")
        integrand = r**2 * lamda
        print(f"I = ∫ ({r})² * ({lamda}) d{var}")
        print(f"I = ∫ {sp.expand(integrand)} d{var}")
        
        I = sp.integrate(integrand, (var, limits[0], limits[1]))
        
        print("\n📋Result\n")
        print(f"I = {I} kg·m²")
        return I

    MOI_Rod_axis_center = Formula(
        Eq(I , sp.Rational(1,12) * M * (L**2) * (sp.sin(theta)**2)),
        {"I" : I , "M" : M , "L" : L , "theta" : theta},
        {"I" : "kg∙m²" , "M" : "kg" , "L" : "m" , "theta" : "rad"}
    )
    MOI_Rod_axis_edge = Formula(
        Eq(I , sp.Rational(1,3) * M * (L**2) * (sp.sin(theta)**2)),
        {"I" : I , "M" : M , "L" : L , "theta" : theta},
        {"I" : "kg∙m²" , "M" : "kg" , "L" : "m" , "theta" : "rad"}
    )
    MOI_Ring = Formula(
        Eq(I , M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Disc = Formula(
        Eq(I , sp.Rational(1,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Triangular_Plate_along_base = Formula(
        Eq(I , sp.Rational(1,6) * M * H**2),
        {"I" : I , "M" : M , "H" : H},
        {"I" : "kg∙m²" , "M" : "kg" , "H" : "m"}
    )
    MOI_Hollow_Cylinder = Formula(
        Eq(I , M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Solid_Cylinder = Formula(
        Eq(I , sp.Rational(1,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Solid_Cone = Formula(
        Eq(I , sp.Rational(3,10)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Hollow_Cone = Formula(
        Eq(I , sp.Rational(1,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Hollow_sphere = Formula(
        Eq(I , sp.Rational(2,3)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Solid_sphere = Formula(
        Eq(I , sp.Rational(2,5)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    Parallel_Axis_Theorem = Formula(
        Eq(I_new , I_com + M*h**2),
        {"I_new" : I_new , "I_com" : I_com , "M" : M , "h" : h},
        {"I_new" : "kg∙m²" , "I_com" : "kg∙m²" , "M" : "kg" , "h" : "m"}
    )
    Perpendicular_Axis_Theorem = Formula(
        Eq(Iz , Ix + Iy),
        {"Iy" : Iy , "Ix" : Ix , "Iz" : Iz},
        {"Iy" : "kg∙m²" , "Ix" : "kg∙m²" , "Iz" : "kg∙m²"}
    )
    MOI_Ring_Along_Dia = Formula(
        Eq(I , sp.Rational(1,2) * M * R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Disc_Along_Dia = Formula(
        Eq(I , sp.Rational(1,4) * M * R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Axis_tangential_perp_to_plane_of_ring = Formula(
        Eq(I , 2*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Axis_tangential_parallel_to_plane_of_ring = Formula(
        Eq(I , sp.Rational(3,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Axis_tangential_perp_to_plane_of_disc = Formula(
        Eq(I , sp.Rational(3,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Axis_tangential_parallel_to_plane_of_disc = Formula(
        Eq(I , sp.Rational(5,4)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Sphere_Along_Dia_Solid = Formula(
        Eq(I , sp.Rational(2,5)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Axis_tangential_to_sphere_solid = Formula(
        Eq(I , sp.Rational(7,5)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Sphere_Along_Dia_Hollow = Formula(
        Eq(I , sp.Rational(2,3)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_Axis_tangential_to_Hollow_sphere = Formula(
        Eq(I , sp.Rational(5,3)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    MOI_of_Rectangular_Plate = Formula(
        Eq(I , sp.Rational(1,12)*M*L**2),
        {"I" : I , "M" : M , "L" : L},
        {"I" : "kg∙m²" , "M" : "kg" , "L" : "m"}
    )
    MOI_of_Rectangular_Plate_perp = Formula(
        Eq(Iy , sp.Rational(1,12)*M*(L**2 + B**2)),
        {"Iy" : Iy , "M" : M , "L" : L , "B" : B},
        {"Iy" : "kg∙m²" , "M" : "kg" , "L" : "m" , "B" : "m"}
    )
    MOI_of_Square_Plate = Formula(
        Eq(I , sp.Rational(1,6)*M*L**2),
        {"I" : I , "M" : M , "L" : L},
        {"I" : "kg∙m²" , "M" : "kg" , "L" : "m"}
    )
    MOI_of_Square_Plate_dia = Formula(
        Eq(I , sp.Rational(1,12)*M*L**2),
        {"I" : I , "M" : M , "L" : L},
        {"I" : "kg∙m²" , "M" : "kg" , "L" : "m"}
    )
    MOI_Rectangular_Lamina_along_sides = Formula(
        [Eq(I1,sp.Rational(1,3)*M*L**2),Eq(I2,sp.Rational(1,3)*M*B**2)],
        {"I1" : I1 , "I2" : I2 , "M" : M , "L" : L , "B" : B},
        {"I1" : "kg∙m²" , "I2" : "kg∙m²" , "M" : "kg" , "L" : "m" , "B" : "m"}
    )
    MOI_Rectangular_Lamina_perp_along_edge_center = Formula(
        [Eq(I1,sp.Rational(1,12)*M*(L**2 + B**2)),Eq(I2,sp.Rational(1,3)*M*(L**2 + B**2))],
        {"I1" : I1 , "I2" : I2 , "M" : M , "L" : L , "B" : B},
        {"I1" : "kg∙m²" , "I2" : "kg∙m²" , "M" : "kg" , "L" : "m" , "B" : "m"}
    )
    MOI_of_Cuboid_with_diff_axis = Formula(
        [Eq(I1,sp.Rational(1,12) * M * (L**2 + B**2)),Eq(I2,sp.Rational(1,12) * M * (B**2 + H**2)),Eq(I3,sp.Rational(1,12) * M * (H**2 + L**2))],
        {"I1" : I1 , "I2" : I2 , "I3" : I3 , "M" : M , "L" : L , "B" : B , "H" : H},
        {"I1" : "kg∙m²" , "I2" : "kg∙m²" , "I3" : "kg∙m²" , "M" : "kg" , "L" : "m" , "B" : "m" , "H" : "m"}
    )
    MOI_of_Cube_with_diff_axis = Formula(
        [Eq(I , sp.Rational(1,6)*M*L**2) , Eq(I_new,sp.Rational(2,3) * M * L**2)],
        {"I" : I , "M" : M , "L" : L , "I_new" : I_new},
        {"I" : "kg∙m²" , "M" : "kg" , "L" : "m" , "I_new" : "kg∙m²"}
    )
    @staticmethod
    def Com_from_Moi(I_expr,var):
        print("\n📝Given\n")
        print(f"I = {I_expr}")
        print("\n📐Formula\n")
        print(f"Com = dI/d{var} = 0")
        print("\n🔄️Substituion\n")
        print(f"Com = d({I_expr})/d{var} = 0")
        com_expr = diff(I_expr,var)
        print(f"Com = {com_expr} = 0")
        print("\n📄Result\n")
        eq = sp.solve(com_expr,var)
        print(f"Com = {eq}")
        return eq
    Thin_Hollow_Cylinder_about_its_geometric_axis_parallel_to_its_length = Formula(
        Eq(I , M * R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    Thin_Hollow_Cylinder_about_its_geometric_axis_perp_to_its_length_pass_through_com = Formula(
        Eq(I ,sp.Rational(1,12)*M*L**2 + sp.Rational(1,2)*M * R**2),
        {"I" : I , "M" : M , "R" : R , "L" : L},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m" , "L" : "m"}
    )
    Thin_Hollow_Cylinder_about_its_geometric_axis_perp_to_its_length_pass_through_one_end = Formula(
        Eq(I ,sp.Rational(1,3)*M*L**2 + sp.Rational(1,2)*M * R**2),
        {"I" : I , "M" : M , "R" : R , "L" : L},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m" , "L" : "m"}
    )
    Solid_cylinder_about_its_geometrical_axis_which_is_parallel_to_length = Formula(
        Eq(I , sp.Rational(1,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    Solid_cylinder_about_its_geometrical_axis_which_is_parallel_to_cylindrical_surface = Formula(
        Eq(I , sp.Rational(3,2)*M*R**2),
        {"I" : I , "M" : M , "R" : R},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m"}
    )
    Solid_cylinder_about_its_axis_passing_through_com_which_is_perp_to_length = Formula(
        Eq(I , sp.Rational(1,12)*M*L**2 + sp.Rational(1,4) * M * R**2),
        {"I" : I , "M" : M , "R" : R , "L" : L},
        {"I" : "kg∙m²" , "M" : "kg" , "R" : "m" , "L" : "m"}
    )
    Radius_of_gyration_rod_along_edge = Formula(
        Eq(k**2,sp.Rational(1,3)*L**2),
        {"k" : k , "L" : L},
        {"k" : "m" , "L" : "m"}
    )
    Radius_of_gyration_rod_along_center = Formula(
        Eq(k**2,sp.Rational(1,12)*L**2),
        {"k" : k , "L" : L},
        {"k" : "m" , "L" : "m"}
    )
    Radius_of_gyration_disc = Formula(
        Eq(k**2,sp.Rational(1,2)*R**2),
        {"k" : k , "R" : R},
        {"k" : "m" , "R" : "m"}
    )
    Radius_of_gyration_ring = Formula(
        Eq(k**2,R**2),
        {"k" : k , "R" : R},
        {"k" : "m" , "R" : "m"}
    )
    @staticmethod
    def Torque_from_force_in_vector(F_vec , r_vec):
        print("\n📝Given\n")
        print(f"F = {F_vec}")
        print(f"r = {r_vec}")
        print("\n📐Formula\n")
        print("τ = r x F")
        print("\n🔄️Substitution\n")
        print(f"τ = {r_vec} x {F_vec}")
        print("\n📄Result\n")
        res = r_vec.cross(F_vec)
        print(f"τ = {res}")
        return res
    @staticmethod
    def Torque_from_force_in_Numerical(F_vec , r_vec , theta):
        print("\n📝Given\n")
        print(f"F = {F_vec}")
        print(f"r = {r_vec}")
        print(f"θ = {theta} rad")
        print("\n📐Formula\n")
        print("τ = |r|∙|F|∙sin(θ)")
        print(f"\n🎯Magnitude of the Vector Given\n")
        F = Vector.magnitude(F_vec)
        print(f"|F| = {F} N")
        r = Vector.magnitude(r_vec)
        print(f"|r| = {r} m")
        print("\n🔄️Substitution\n")
        print(f"τ = {r}∙{F}∙sin({theta})")
        print("\n📄Result\n")
        res = r*F*(sp.sin(theta))
        print(f"τ = {res} N∙m")
        return res
    Torque_General_formula_in_Force = Formula(
        Eq(torque , r * F * sp.sin(theta)),
        {"torque" : torque , "r" : r , "F" : F , "theta" : theta},
        {"torque" : "N∙m" , "r" : "m" , "F" : "N" , "theta" : "rad"}
    )
    Torque_General_formula_in_MOI = Formula(
        Eq(torque , I * alpha),
        {"torque" : torque , "I" : I , "alpha" : alpha },
        {"torque" : "N∙m" , "I" : "kg∙m²" , "alpha" : "rad/s²"}
    )
    Kinetic_Energy_of_Rotation = Formula(
        Eq(Ke , sp.Rational(1,2) * I * omega**2),
        {"Ke" : Ke , "I" : I , "omega" : omega},
        {"Ke" : "J" , "I" : "kg∙m²" , "omega" : "rad/s"}
    )
    Rotational_Constraint = Formula(
        Eq(R1*omega1 , R2*omega2),
        {"R1" : R1 , "R2" : R2 , "omega1" : omega1 , "omega2" : omega2},
        {"R1" : "m" , "R2" : "m" , "omega1" : "rad/s" , "omega2" : "rad/s"}
    )
    @staticmethod
    def Angular_Momentum_using_Momentum_vector(r_vec,p_vec):
        print("\n📝Given\n")
        print(f"r = {r_vec}")
        print(f"p = {p_vec}")
        print("\n📐Formula\n")
        print("L = r x p")
        print("\n🔄️Substitution\n")
        print(f"L = {r_vec} x {p_vec}")
        print("\n📄Result\n")
        res = r_vec.cross(p_vec)
        print(f"L = {res}")
        return res

    @staticmethod
    def Angular_Momentum_using_Momentum_numerical(r_vec,p_vec,theta):
        print("\n📝Given\n")
        print(f"r = {r_vec}")
        print(f"p = {p_vec}")
        print(f"θ = {theta} rad")
        print("\n📐Formula\n")
        print("L = |r|∙|p|∙sin(θ)")
        print("\n🎯Magnitude of the Vector given\n")
        r = Vector.magnitude(r_vec)
        p = Vector.magnitude(p_vec)
        print(f"|r| = {r}")
        print(f"|p| = {p}")
        print("\n🔄️Substitution\n")
        print(f"L = {r}∙{p}∙sin({theta})")
        print("\n📄Result\n")
        res = r*p*sp.sin(theta)
        print(f"L = {res} kg∙m²/s")
        return res

    Angular_Momentum_using_Momentum_general = Formula(
        Eq(Ang_P , r * p * sp.sin(theta)),
        {"Ang_P" : Ang_P , "r" : r , "p" : p , "theta" : theta},
        {"Ang_P" : "kg∙m²/s" , "r" : "m" , "p" : "kg∙m/s" , "theta" : "rad"}
    )
    Angular_Momentum_using_MOI = Formula(
        Eq(Ang_P , I * omega),
        {"Ang_P" : Ang_P , "I" : I , "omega" : omega},
        {"Ang_P" : "kg∙m²/s" , "I" : "kg∙m²" , "omega" : "rad/s"}
    )
    @staticmethod
    def Angular_Momentum_for_body_rotating(I,omega_vec,m,r_vec , v_com):
        i = Vector(1,0,0)
        print("\n📝 Given\n")
        print(f"I = {I} kg∙m²")
        print(f"ω = {omega_vec}")
        print(f"m = {m} kg")
        print(f"r = {r_vec}")
        print(f"vcom = {v_com}")
        print("\n 📐Formula\n")
        print("L = I∙ω + m∙(r x Vcom)")
        print("\n🔄️ Substitution\n")
        print(f"L = {I} ∙{omega_vec} + {m}∙({r_vec} x {v_com})")
        L_first = Vector.__mul__(omega_vec,I)
        L_last1 = r_vec.cross(v_com)
        L_last2 = Vector.__mul__(L_last1,m)
        print(f"L = {L_first} + {m}∙({L_last1})")
        print(f"L = {L_first} + ({L_last2})")
        i_comp = L_last2.dot(i)
        if i_comp<0:
            print(f"L = {L_first} {L_last2}")
        else:
            print(f"L = {L_first} + {L_last2}")
        print("\n📄 Result\n")
        res = Vector.__add__(L_first,L_last2)
        print(f"L = {res}")
        return res
    @staticmethod
    def torque_from_angular_Momentum(L_expr,var,eval=None):
        print("\n📝 Given\n")
        print(f"L = {L_expr}")
        print("\n📐 Formula\n")
        print(f"τ = dL/d{var}")
        print("\n🔄️ Substitution\n")
        print(f"τ = d({L_expr})/d{var}")
        res = diff(L_expr,var)
        print("\n📄 Result\n")
        print(f"τ = {res}")
        if eval is not None:
            print(f"At {var} = {eval}")
            result = res.subs(var,eval)
            print(f"τ = {result}N∙m")
            return result
        return res
    @staticmethod
    def Angular_Momentum_from_Torque(τ_expr,var,lower,upper):
        print("\n📝 Given\n")
        print(f"τ = {τ_expr}")
        print("\n📐 Formula\n")
        print(f"L = ∫τd{var}")
        print("\n🔄️ Substitution\n")
        print(f"L = ∫[{lower}→{upper}] {τ_expr}d{var}")
        print(f"L = [{integrate(τ_expr,var)}]{lower}→{upper}")
        res = integrate(τ_expr,(var,lower,upper))
        print("\n📄 Result\n")
        print(f"L = {res} kg∙m²/s")
        return res
    Conservation_of_Angular_momentum = Formula(
        Eq(Lf-Li,0),
        {"Lf" : Lf , "Li" : Li},
        {"Lf" : "kg∙m²/s" , "Li" : "kg∙m²/s"}
    )
    Ice_Skating = Formula(
        Eq(I1*omega1,I2*omega2),
        {"I1" : I1 , "I2" : I2 , "omega1" : omega1 , "omega2" : omega2},
        {"I1" : "kg∙m²" , "I2" : "kg∙m²" , "omega1" : "rad/s" , "omega2" : "rad/s"}
    )
    Co_axial_disc_both_rotating_in_same_direction = Formula(
        [Eq((I1 + I2)*omega , (I1*omega1) + (I2*omega2)) , Eq(Kei , sp.Rational(1,2)*(I1*omega1**2 + I2*omega2**2)) , Eq(Kef , sp.Rational(1,2)*(I1+I2)*omega**2) , Eq(delta_K , (sp.Rational(1,2) * (I1*I2) * (omega1-omega2)**2)/(I1+I2))],
        {"I1" : I1 , "I2" : I2 , "omega1" : omega1 , "omega2" : omega2 , "omega" : omega , "Kef" : Kef , "Kei" : Kei , "delta_K" : delta_K},
        {"I1" : "kg∙m²" , "I2" : "kg∙m²" , "omega1" : "rad/s" , "omega2" : "rad/s" , "omega" : "rad/s" , "Kef" : "J" , "Kei" : "J" , "delta_K" : "J"}
    )
    Co_axial_disc_both_rotating_in_opp_direction = Formula(
        [Eq((I1 + I2)*omega , (I2*omega2) - (I1*omega1)) , Eq(delta_K , (sp.Rational(1,2) * (I1*I2) * (omega1+omega2)**2)/(I1+I2))],
        {"I1" : I1 , "I2" : I2 , "omega1" : omega1 , "omega2" : omega2 , "omega" : omega , "delta_K" : delta_K},
        {"I1" : "kg∙m²" , "I2" : "kg∙m²" , "omega1" : "rad/s" , "omega2" : "rad/s" , "omega" : "rad/s" , "delta_K" : "J"}
    )
    Jumping_From_Disc_urel_to_ground = Formula(
        Eq(omega, m*v*r/I),
        {"omega" : omega , "m" : m , "v" : v , "r" : r , "I" : I},
        {"omega" : "rad/s" , "m" : "kg" , "v" : "m/s" , "r" : "m" , "I" : "kg∙m²"}
    )
    Jumping_From_Disc_urel_to_platform = Formula(
        Eq(omega, m*v*r/(m*r**2 + I)),
        {"omega" : omega , "m" : m , "v" : v , "r" : r , "I" : I},
        {"omega" : "rad/s" , "m" : "kg" , "v" : "m/s" , "r" : "m" , "I" : "kg∙m²"}
    )
    Collision_Problem_ball_hits_rod_and_ball_stops_hinge = Formula(
        Eq(m*v*L , sp.Rational(1,3)*M*L**2*omega),
        {"omega" : omega , "v" : v , "L" : L , "m" : m , "M" : M},
        {"omega" : "rad/s" , "v" : "m/s" , "L" : "m" , "m" : "kg" , "M" : "kg"}
    )
    Collision_Problem_ball_hits_rod_and_ball_stick_to_rod_hinge = Formula(
        Eq(m*v*L , (sp.Rational(1,3)*M*L**2 + m*L**2)*omega),
        {"omega" : omega , "v" : v , "L" : L , "m" : m , "M" : M},
        {"omega" : "rad/s" , "v" : "m/s" , "L" : "m" , "m" : "kg" , "M" : "kg"}
    )
    Collision_Problem_ball_hits_rod_no_hinge = Formula(
        [
            Eq(m * v, M * vcom),
            Eq(m * v * L / 2, sp.Rational(1, 12) * M * L**2 * omega)
        ],
        {"vcom": vcom, "m": m, "M": M, "v": v, "omega": omega, "L": L},
        {"vcom": "m/s", "m": "kg", "M": "kg", "v": "m/s", "omega": "rad/s", "L": "m"}
    )
    Kinetic_Energy_Translational = Formula(
        Eq(Ke , sp.Rational(1,2)*m*vcom**2),
        {"Ke" : Ke , "m" : m , "vcom" : vcom},
        {"Ke" : "J" , "m" : "kg" , "vcom" : "m/s"}
    )
    Kinetic_Energy_Rotational = Formula(
        Eq(Ke , sp.Rational(1,2)*I*omega**2),
        {"Ke" : Ke , "I" : I , "omega" : omega},
        {"Ke" : "J" , "I" : "kg∙m²" , "omega" : "rad/s"}
    )
    Kinetic_Energy_Combined_Rotational_and_Translational = Formula(
        Eq(Ke , sp.Rational(1,2)*m*vcom**2 + sp.Rational(1,2)*I*omega**2),
        {"Ke" : Ke , "I" : I , "omega" : omega , "m" : m , "vcom" : vcom},
        {"Ke" : "J" , "I" : "kg∙m²" , "omega" : "rad/s" , "m" : "kg" , "vcom" : "m/s"}
    )
    V_com_of_Pure_Rolling = Formula(
        Eq(vcom , R * omega),
        {"vcom" : vcom , "R" : R , "omega" : omega},
        {"vcom" : "m/s" , "R" : "m" , "omega" : "rad/s"}
    )
    V_at_any_point_in_Pure_Rolling = Formula(
        Eq(v , omega * sp.sqrt(r**2 + R**2 + 2*R*r*sp.cos(theta))),
        {"v" : v , "R" : R , "r" : r , "theta" : theta , "omega" : omega},
        {"v" : "m/s" , "R" : "m" , "r" : "m" , "theta" : "rad" , "omega" : "rad/s"}
    )
    @staticmethod
    def Combined_Rotational_and_Translational_Motion(V_rot , V_trans):
        print("\n📝 Given\n")
        print(f"V_rot = {V_rot}")
        print(f"V_trans = {V_trans}\n")
        print("🎯Condition Check :-\n")
        if V_trans>V_rot:
            print("V_trans > V_rot\n")
            print("vc > Rω\n")
            print("Case :- Rolling with skidding")
            print("Kinetic Friction Applied in Backward Direction\n")
            return "Rolling with skidding"
        elif V_trans<V_rot:
            print("V_trans < V_rot\n")
            print("vc < Rω\n")
            print("Case :- Rolling with slipping")
            print("Kinetic Friction Applied in Forward Direction\n")
            return "Rolling with slipping"
        else:
            print("V_trans = V_rot\n")
            print("vc = Rω\n")
            print("Case :- Pure Rolling")
            print("Static Friction Applied No tendency of Slipping\n")
            return "Pure Rolling"
        # ════════════════════════════════════════════════════════
    # ── SINGLE SURFACE ─────────────────────────────────────
    # ════════════════════════════════════════════════════════

    Pure_Rolling_single_surface_at_rest = Formula(
        Eq(vcom, R * omega),
        {"vcom": vcom, "R": R, "omega": omega},
        {"vcom": "m/s", "R": "m", "omega": "rad/s"}
    )
    
    Pure_Rolling_single_surface_moving = Formula(
        Eq(vcom, v_bot + R * omega),
        {"vcom": vcom, "v_bot": v_bot, "R": R, "omega": omega},
        {"vcom": "m/s", "v_bot": "m/s", "R": "m", "omega": "rad/s"}
    )

    # ════════════════════════════════════════════════════════
    # ── DOUBLE SURFACE (SANDWICH) ──────────────────────────
    # ════════════════════════════════════════════════════════

    Pure_Rolling_double_surface_one_at_rest = Formula(
        [
            Eq(vcom, R * omega), 
            Eq(v_top, 2 * R * omega)
        ],
        {"vcom": vcom, "v_top": v_top, "R": R, "omega": omega},
        {"vcom": "m/s", "v_top": "m/s", "R": "m", "omega": "rad/s"}
    )
    
    Pure_Rolling_double_surface_both_moving_in_same_direction = Formula(
        [
            # No slip at bottom: v_com - R*omega = v_bot
            Eq(v_bot, vcom - R * omega), 
            
            # No slip at top: v_com + R*omega = v_top
            Eq(v_top, vcom + R * omega), 
            
            # Average relation (derived from adding the two above)
            Eq(vcom, sp.Rational(1, 2) * (v_bot + v_top))
        ],
        {"vcom": vcom, "v_bot": v_bot, "v_top": v_top, "R": R, "omega": omega},
        {"vcom": "m/s", "v_bot": "m/s", "v_top": "m/s", "R": "m", "omega": "rad/s"}
    )
    
    Pure_Rolling_double_surface_both_moving_in_diff_direction = Formula(
        [
            # Assuming sphere rotates such that bottom point moves right
            # No slip at bottom: v_com + R*omega = v_bot
            Eq(v_bot, vcom + R * omega), 
            
            # No slip at top: v_com - R*omega = -v_top  => v_top = R*omega - v_com
            Eq(v_top, R * omega - vcom), 
            
            # Derived relation
            Eq(vcom, sp.Rational(1, 2) * (v_bot - v_top))
        ],
        {"vcom": vcom, "v_bot": v_bot, "v_top": v_top, "R": R, "omega": omega},
        {"vcom": "m/s", "v_bot": "m/s", "v_top": "m/s", "R": "m", "omega": "rad/s"}
    )
    Rolling_Motion_Incline = Formula(
        [Eq(a,R**2 * g * sp.sin(theta)/(R**2 + k**2)) , Eq(f, M*g*sp.sin(theta) / (1 + (R**2)/(k**2))) , Eq(us , sp.tan(theta)/(1 + (k**2)/(R**2))) , Eq(t , sp.sqrt(((2*L*(1+ (k**2)/(R**2)))/(g*sp.sin(theta))))) , Eq(v , sp.sqrt((2*g*h)/(1 + (k**2)/(R**2))))],
        {"a" : a , "R" : R , "g" : g , "theta" : theta , "k" : k , "f" : f , "M" : M , "us" : us , "t" : t , "L" : L , "h" : h , "v" : v},
        {"a" : "m/s²" , "R" : "m" , "g" : "m/s²" , "theta" : "rad" , "k" : "m" , "f" : "N" , "M" : "kg" , "us" : "" , "t" : "s" , "L" : "m" , "h" : "m" , "v" : "m/s"}
    )
    Kinetic_Energy_of_Pure_rolling_body = Formula(
        [
            # 1. Translational KE
            Eq(Ke_trans, sp.Rational(1, 2) * m * v**2), 
            
            # 2. Rotational KE
            Eq(Ke_rot, sp.Rational(1, 2) * m * v**2 * (k**2 / R**2)), 
            
            # 3. Total KE (Translational + Rotational)
            # ✅ FIXED: Added Eq(Ke_total, ...) and simplified the bracket
            Eq(Total_Ke, sp.Rational(1, 2) * m * v**2 * (1 + (k**2 / R**2)))
        ],
        {
            "Ke_trans"      : Ke_trans, 
            "Ke_rot"  : Ke_rot, 
            "Total_Ke": Total_Ke, 
            "m"       : m, 
            "v"       : v, 
            "k"       : k, 
            "R"       : R
        },
        {
            "Ke_trans"      : "J", 
            "Ke_rot"  : "J", 
            "Total_Ke": "J", 
            "m"       : "kg", 
            "v"       : "m/s", 
            "k"       : "m", 
            "R"       : "m"
        }
    )
    Force_Req_to_Topple_the_Body = Formula(
        Eq(F , M*g*L/(2*h)),
        {"F" : F , "M" : M , "g" : g , "L" : L , "h" : h},
        {"F" : "N" , "M" : "kg" , "g" : "m/s²" , "L" : "m" , "h" : "m"},
    )
    @staticmethod
    def smart_solve(known, find):
        """
        Smart Solver for Rotational Motion - CHAIN OPTIMIZED.
        Formulas are broken down into intermediate variables for maximum auto-chaining.
        """

        # ── Symbol Definitions ──────────────────────────────────────
        (I, M, L, theta, R, H, I_new, I_com, h, Ix, Iy, Iz, B, I1, I2, I3, 
         k, torque, r, F, alpha, Ke, omega, R1, R2, omega1, omega2, Ang_P, p, 
         Lf, Li, Kei, Kef, delta_K, m, v, vcom, v_top, v_bot, a, f, us, t, g, 
         Ke_trans, Ke_rot, Total_Ke) = symbols(
            "I M L theta R H I_new I_com h Ix Iy Iz B I1 I2 I3 "
            "k torque r F alpha Ke omega R1 R2 omega1 omega2 Ang_P p "
            "Lf Li Kei Kef delta_K m v vcom v_top v_bot a f us t g "
            "Ke_trans Ke_rot Total_Ke"
        )

        # ── Formulas Dictionary (CHAIN OPTIMIZED) ──────────────────
        formulas = {

            # ════════════════════════════════════════════════════════
            # ── MOMENT OF INERTIA (MOI) ────────────────────────────
            # ════════════════════════════════════════════════════════

            "MOI_Rod_axis_center"
            : Eq(I, sp.Rational(1, 12) * M * L**2 * sp.sin(theta)**2),

            "MOI_Rod_axis_edge"
            : Eq(I, sp.Rational(1, 3) * M * L**2 * sp.sin(theta)**2),

            "MOI_Ring"
            : Eq(I, M * R**2),

            "MOI_Ring_Along_Dia"
            : Eq(I, sp.Rational(1, 2) * M * R**2),

            "MOI_Axis_tangential_perp_to_plane_of_ring"
            : Eq(I, 2 * M * R**2),

            "MOI_Axis_tangential_parallel_to_plane_of_ring"
            : Eq(I, sp.Rational(3, 2) * M * R**2),

            "MOI_Disc"
            : Eq(I, sp.Rational(1, 2) * M * R**2),

            "MOI_Disc_Along_Dia"
            : Eq(I, sp.Rational(1, 4) * M * R**2),

            "MOI_Axis_tangential_perp_to_plane_of_disc"
            : Eq(I, sp.Rational(3, 2) * M * R**2),

            "MOI_Axis_tangential_parallel_to_plane_of_disc"
            : Eq(I, sp.Rational(5, 4) * M * R**2),

            "MOI_Triangular_Plate_along_base"
            : Eq(I, sp.Rational(1, 6) * M * H**2),

            "MOI_Hollow_Cylinder"
            : Eq(I, M * R**2),

            "Thin_Hollow_Cylinder_about_its_geometric_axis_parallel_to_its_length"
            : Eq(I, M * R**2),

            "Thin_Hollow_Cylinder_about_its_geometric_axis_perp_to_its_length_pass_through_com"
            : Eq(I, sp.Rational(1, 12) * M * L**2 + sp.Rational(1, 2) * M * R**2),

            "Thin_Hollow_Cylinder_about_its_geometric_axis_perp_to_its_length_pass_through_one_end"
            : Eq(I, sp.Rational(1, 3) * M * L**2 + sp.Rational(1, 2) * M * R**2),

            "MOI_Solid_Cylinder"
            : Eq(I, sp.Rational(1, 2) * M * R**2),

            "Solid_cylinder_about_its_geometrical_axis_which_is_parallel_to_length"
            : Eq(I, sp.Rational(1, 2) * M * R**2),

            "Solid_cylinder_about_its_geometrical_axis_which_is_parallel_to_cylindrical_surface"
            : Eq(I, sp.Rational(3, 2) * M * R**2),

            "Solid_cylinder_about_its_axis_passing_through_com_which_is_perp_to_length"
            : Eq(I, sp.Rational(1, 12) * M * L**2 + sp.Rational(1, 4) * M * R**2),

            "MOI_Solid_Cone"
            : Eq(I, sp.Rational(3, 10) * M * R**2),

            "MOI_Hollow_Cone"
            : Eq(I, sp.Rational(1, 2) * M * R**2),

            "MOI_Hollow_sphere"
            : Eq(I, sp.Rational(2, 3) * M * R**2),

            "MOI_Sphere_Along_Dia_Hollow"
            : Eq(I, sp.Rational(2, 3) * M * R**2),

            "MOI_Axis_tangential_to_Hollow_sphere"
            : Eq(I, sp.Rational(5, 3) * M * R**2),

            "MOI_Solid_sphere"
            : Eq(I, sp.Rational(2, 5) * M * R**2),

            "MOI_Sphere_Along_Dia_Solid"
            : Eq(I, sp.Rational(2, 5) * M * R**2),

            "MOI_Axis_tangential_to_sphere_solid"
            : Eq(I, sp.Rational(7, 5) * M * R**2),

            # ════════════════════════════════════════════════════════
            # ── AXIS THEOREMS ───────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Parallel_Axis_Theorem"
            : Eq(I_new, I_com + M * h**2),

            "Perpendicular_Axis_Theorem"
            : Eq(Iz, Ix + Iy),

            # ════════════════════════════════════════════════════════
            # ── LAMINA, PLATES & CUBOIDS ───────────────────────────
            # ════════════════════════════════════════════════════════

            "MOI_of_Rectangular_Plate"
            : Eq(I, sp.Rational(1, 12) * M * L**2),

            "MOI_of_Rectangular_Plate_perp"
            : Eq(Iy, sp.Rational(1, 12) * M * (L**2 + B**2)),

            "MOI_of_Square_Plate"
            : Eq(I, sp.Rational(1, 6) * M * L**2),

            "MOI_of_Square_Plate_dia"
            : Eq(I, sp.Rational(1, 12) * M * L**2),

            "MOI_Rectangular_Lamina_along_sides_L"
            : Eq(I1, sp.Rational(1, 3) * M * L**2),

            "MOI_Rectangular_Lamina_along_sides_B"
            : Eq(I2, sp.Rational(1, 3) * M * B**2),

            "MOI_Rectangular_Lamina_perp_along_edge_center"
            : Eq(I1, sp.Rational(1, 12) * M * (L**2 + B**2)),

            "MOI_Rectangular_Lamina_perp_along_edge_end"
            : Eq(I2, sp.Rational(1, 3) * M * (L**2 + B**2)),

            "MOI_of_Cuboid_with_diff_axis_LB"
            : Eq(I1, sp.Rational(1, 12) * M * (L**2 + B**2)),

            "MOI_of_Cuboid_with_diff_axis_BH"
            : Eq(I2, sp.Rational(1, 12) * M * (B**2 + H**2)),

            "MOI_of_Cuboid_with_diff_axis_HL"
            : Eq(I3, sp.Rational(1, 12) * M * (H**2 + L**2)),

            "MOI_of_Cube_with_diff_axis_center"
            : Eq(I, sp.Rational(1, 6) * M * L**2),

            "MOI_of_Cube_with_diff_axis_edge"
            : Eq(I_new, sp.Rational(2, 3) * M * L**2),

            # ════════════════════════════════════════════════════════
            # ── RADIUS OF GYRATION ──────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Radius_of_gyration_rod_along_edge"
            : Eq(k**2, sp.Rational(1, 3) * L**2),

            "Radius_of_gyration_rod_along_center"
            : Eq(k**2, sp.Rational(1, 12) * L**2),

            "Radius_of_gyration_disc"
            : Eq(k**2, sp.Rational(1, 2) * R**2),

            "Radius_of_gyration_ring"
            : Eq(k**2, R**2),

            # ════════════════════════════════════════════════════════
            # ── TORQUE & ANGULAR ACCELERATION ──────────────────────
            # ════════════════════════════════════════════════════════

            "Torque_General_formula_in_Force"
            : Eq(torque, r * F * sp.sin(theta)),

            "Torque_General_formula_in_MOI"
            : Eq(torque, I * alpha),

            # ════════════════════════════════════════════════════════
            # ── ROTATIONAL KINETIC ENERGY ──────────────────────────
            # ════════════════════════════════════════════════════════

            "Kinetic_Energy_of_Rotation"
            : Eq(Ke, sp.Rational(1, 2) * I * omega**2),

            "Kinetic_Energy_Translational"
            : Eq(Ke, sp.Rational(1, 2) * m * vcom**2),

            "Kinetic_Energy_Rotational"
            : Eq(Ke, sp.Rational(1, 2) * I * omega**2),

            "Kinetic_Energy_Combined_Rotational_and_Translational"
            : Eq(Ke, sp.Rational(1, 2) * m * vcom**2 + sp.Rational(1, 2) * I * omega**2),

            # ════════════════════════════════════════════════════════
            # ── ROTATIONAL CONSTRAINT ──────────────────────────────
            # ════════════════════════════════════════════════════════

            "Rotational_Constraint"
            : Eq(R1 * omega1, R2 * omega2),

            # ════════════════════════════════════════════════════════
            # ── ANGULAR MOMENTUM ───────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Angular_Momentum_using_Momentum_general"
            : Eq(Ang_P, r * p * sp.sin(theta)),

            "Angular_Momentum_using_MOI"
            : Eq(Ang_P, I * omega),

            "Conservation_of_Angular_momentum"
            : Eq(Lf, Li),

            "Ice_Skating"
            : Eq(I1 * omega1, I2 * omega2),

            # ════════════════════════════════════════════════════════
            # ── CO-AXIAL DISC PROBLEMS ─────────────────────────────
            # ════════════════════════════════════════════════════════

            "Co_axial_disc_both_rotating_in_same_direction_omega"
            : Eq((I1 + I2) * omega, I1 * omega1 + I2 * omega2),

            "Co_axial_disc_both_rotating_in_same_direction_Kei"
            : Eq(Kei, sp.Rational(1, 2) * (I1 * omega1**2 + I2 * omega2**2)),

            "Co_axial_disc_both_rotating_in_same_direction_Kef"
            : Eq(Kef, sp.Rational(1, 2) * (I1 + I2) * omega**2),

            "Co_axial_disc_both_rotating_in_same_direction_delta_K"
            : Eq(delta_K, (sp.Rational(1, 2) * I1 * I2 * (omega1 - omega2)**2) / (I1 + I2)),

            "Co_axial_disc_both_rotating_in_opp_direction_omega"
            : Eq((I1 + I2) * omega, I2 * omega2 - I1 * omega1),

            "Co_axial_disc_both_rotating_in_opp_direction_delta_K"
            : Eq(delta_K, (sp.Rational(1, 2) * I1 * I2 * (omega1 + omega2)**2) / (I1 + I2)),

            # ════════════════════════════════════════════════════════
            # ── JUMPING FROM DISC ──────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Jumping_From_Disc_urel_to_ground"
            : Eq(omega, m * v * r / I),

            "Jumping_From_Disc_urel_to_platform"
            : Eq(omega, m * v * r / (m * r**2 + I)),

            # ════════════════════════════════════════════════════════
            # ── COLLISION PROBLEMS ─────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Collision_Problem_ball_hits_rod_and_ball_stops_hinge"
            : Eq(m * v * L, sp.Rational(1, 3) * M * L**2 * omega),

            "Collision_Problem_ball_hits_rod_and_ball_stick_to_rod_hinge"
            : Eq(m * v * L, (sp.Rational(1, 3) * M * L**2 + m * L**2) * omega),

            "Collision_Problem_ball_hits_rod_no_hinge_Lin_Mom"
            : Eq(m * v, M * vcom),

            "Collision_Problem_ball_hits_rod_no_hinge_Ang_Mom"
            : Eq(m * v * L / 2, sp.Rational(1, 12) * M * L**2 * omega),

            # ════════════════════════════════════════════════════════
            # ── PURE ROLLING ───────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "V_com_of_Pure_Rolling"
            : Eq(vcom, R * omega),

            "V_at_any_point_in_Pure_Rolling"
            : Eq(v, omega * sp.sqrt(r**2 + R**2 + 2 * R * r * sp.cos(theta))),

            "Pure_Rolling_single_surface_at_rest"
            : Eq(vcom, R * omega),

            "Pure_Rolling_single_surface_moving"
            : Eq(vcom, v_bot + R * omega),

            "Pure_Rolling_double_surface_one_at_rest_com"
            : Eq(vcom, R * omega),

            "Pure_Rolling_double_surface_one_at_rest_top"
            : Eq(v_top, 2 * R * omega),

            "Pure_Rolling_double_surface_both_moving_in_same_direction_bot"
            : Eq(v_bot, vcom - R * omega), 

            "Pure_Rolling_double_surface_both_moving_in_same_direction_top"
            : Eq(v_top, vcom + R * omega), 

            "Pure_Rolling_double_surface_both_moving_in_same_direction_avg"
            : Eq(vcom, sp.Rational(1, 2) * (v_bot + v_top)),

            "Pure_Rolling_double_surface_both_moving_in_diff_direction_bot"
            : Eq(v_bot, vcom + R * omega),

            "Pure_Rolling_double_surface_both_moving_in_diff_direction_top"
            : Eq(v_top, R * omega - vcom),

            "Pure_Rolling_double_surface_both_moving_in_diff_direction_avg"
            : Eq(vcom, sp.Rational(1, 2) * (v_bot - v_top)),

            # ════════════════════════════════════════════════════════
            # ── ROLLING ON INCLINE ─────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Rolling_Motion_Incline_a"
            : Eq(a, R**2 * g * sp.sin(theta) / (R**2 + k**2)),

            "Rolling_Motion_Incline_f"
            : Eq(f, M * g * sp.sin(theta) / (1 + R**2 / k**2)),

            "Rolling_Motion_Incline_us"
            : Eq(us, sp.tan(theta) / (1 + k**2 / R**2)),

            "Rolling_Motion_Incline_t"
            : Eq(t, sp.sqrt(2 * L * (1 + k**2 / R**2) / (g * sp.sin(theta)))),

            "Rolling_Motion_Incline_v"
            : Eq(v, sp.sqrt(2 * g * h / (1 + k**2 / R**2))),

            # ════════════════════════════════════════════════════════
            # ── KINETIC ENERGY OF PURE ROLLING ─────────────────────
            # ════════════════════════════════════════════════════════

            "Kinetic_Energy_of_Pure_rolling_body_Trans"
            : Eq(Ke_trans, sp.Rational(1, 2) * m * v**2), 

            "Kinetic_Energy_of_Pure_rolling_body_Rot"
            : Eq(Ke_rot, sp.Rational(1, 2) * m * v**2 * (k**2 / R**2)), 

            "Kinetic_Energy_of_Pure_rolling_body_Total"
            : Eq(Total_Ke, sp.Rational(1, 2) * m * v**2 * (1 + k**2 / R**2)),

            # ════════════════════════════════════════════════════════
            # ── TOPPLING ───────────────────────────────────────────
            # ════════════════════════════════════════════════════════

            "Force_Req_to_Topple_the_Body"
            : Eq(F, M * g * L / (2 * h)),
        }

        # ── Units Dictionary ────────────────────────────────────────
        units = {
            "I"       : "kg∙m²",
            "M"       : "kg",
            "L"       : "m",
            "theta"   : "rad",
            "R"       : "m",
            "H"       : "m",
            "I_new"   : "kg∙m²",
            "I_com"   : "kg∙m²",
            "h"       : "m",
            "Ix"      : "kg∙m²",
            "Iy"      : "kg∙m²",
            "Iz"      : "kg∙m²",
            "B"       : "m",
            "I1"      : "kg∙m²",
            "I2"      : "kg∙m²",
            "I3"      : "kg∙m²",
            "k"       : "m",
            "torque"  : "N∙m",
            "r"       : "m",
            "F"       : "N",
            "alpha"   : "rad/s²",
            "Ke"      : "J",
            "omega"   : "rad/s",
            "R1"      : "m",
            "R2"      : "m",
            "omega1"  : "rad/s",
            "omega2"  : "rad/s",
            "Ang_P"   : "kg∙m²/s",
            "p"       : "kg∙m/s",
            "Lf"      : "kg∙m²/s",
            "Li"      : "kg∙m²/s",
            "Kei"     : "J",
            "Kef"     : "J",
            "delta_K" : "J",
            "m"       : "kg",
            "v"       : "m/s",
            "vcom"    : "m/s",
            "v_top"   : "m/s",
            "v_bot"   : "m/s",
            "a"       : "m/s²",
            "f"       : "N",
            "us"      : "",
            "t"       : "s",
            "g"       : "m/s²",
            "Ke_trans": "J",
            "Ke_rot"  : "J",
            "Total_Ke": "J",
        }

        return SmartSolver.solve(formulas, known, find, units)
