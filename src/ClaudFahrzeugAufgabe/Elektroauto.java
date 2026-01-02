package ClaudFahrzeugAufgabe;

public class Elektroauto extends Fahrzeug{
    private double batterieKapazitaet;
    private int reichweite;

    // Konstruktor
    public Elektroauto (String marke , int baujahr , int kilometerstand,double batterieKapazitaet , int reichweite) {
        super(marke,baujahr,kilometerstand);
        this.batterieKapazitaet=batterieKapazitaet;
        this.reichweite=reichweite;
    }

    public double getBatterieKapazitaet() {
        return batterieKapazitaet;
    }

    public int getReichweite() {
        return reichweite;
    }

    public void setBatterieKapazitaet(double batterieKapazitaet) {
        this.batterieKapazitaet = batterieKapazitaet;
    }

    public void setReichweite(int reichweite) {
        this.reichweite = reichweite;
    }
}

