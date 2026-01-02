package ClaudFahrzeugAufgabe;

public class Parkhaus {
    private int stellplaetze ;
    private Fahrzeug fahrzeug;
    private  int fahrzeugzaehler ;

    public Parkhaus (int stellplaetze){
        this.stellplaetze=stellplaetze;
    }
    public void einparken (Fahrzeug fahrzeug) {
        this.fahrzeug=fahrzeug;
    }
    public String getFahrzeugTyp () {
        if (fahrzeug instanceof Elektroauto){return "Elektroauto";}
        if (fahrzeug instanceof Verbrenner){return "Verbrenner";}
        else return "Kein Fahrzeug";
    }
    public int getFahrzeugzaehler () {
        return fahrzeugzaehler;
    }

    public void setStellplaetze(int stellplaetze) {
        this.stellplaetze = stellplaetze;
    }

    public void setFahrzeug(Fahrzeug fahrzeug) {
        this.fahrzeug = fahrzeug;
    }

    public void setFahrzeugzaehler(int fahrzeugzaehler) {
        this.fahrzeugzaehler = fahrzeugzaehler;
    }
}
