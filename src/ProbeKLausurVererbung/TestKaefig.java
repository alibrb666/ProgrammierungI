package ProbeKLausurVererbung;

public class TestKaefig {
    static void main() {
        Vogel v1 = new Vogel('M',2,30,"Blau","Vogel");
        Hase h1 = new Hase('F',5,67,"Weiss","Hase");
        Kaefig k1 = new Kaefig(23.45);
        k1.setBewohner(v1);
        System.out.println(v1.getArtDesTieres());
        k1.setBewohner(h1);
        System.out.println(k1.getArtbewohner());
    }
}
