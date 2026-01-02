package ClaudFahrzeugAufgabe;

public class ParkhausTest {
    static void main() {
        Parkhaus parkhaus1 = new Parkhaus(100);
        Elektroauto elektroauto1 = new Elektroauto("Tesla",2013,15000,75.5,450);
        Verbrenner verbrenner1 = new Verbrenner("BMW",2020,45000,"Diesel",60.0);
        parkhaus1.setFahrzeug(elektroauto1);
        System.out.println(parkhaus1.getFahrzeugTyp());
        System.out.println(Fahrzeug.getFahrzeugZaehler());
        parkhaus1.setFahrzeug(verbrenner1);
        System.out.println(parkhaus1.getFahrzeugTyp());
    elektroauto1=null;
        System.gc();
    verbrenner1=null;
    System.gc();
        try {
            Thread.sleep(1000);  // NICHT VERGESSEN!
        } catch (InterruptedException ex) {
            ex.printStackTrace();
        }
        System.out.println(Fahrzeug.getFahrzeugZaehler());
    }
}
