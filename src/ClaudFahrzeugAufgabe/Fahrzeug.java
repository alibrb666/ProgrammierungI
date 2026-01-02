package ClaudFahrzeugAufgabe;

public class Fahrzeug {
    protected String marke ;
    protected int baujahr;
    protected int kilometerstand;
    private static int fahrzeugZaehler ;
    //Konstruktor
    public Fahrzeug () {}
    public Fahrzeug (String marke , int baujahr , int kilometerstand) {
this.setBaujahr(baujahr);
this.setKilometerstand(kilometerstand);
this.setMarke(marke);
fahrzeugZaehler++;
    }

    public void setMarke(String M) {
        if (M==null||M.trim().isEmpty()){this.marke="Default Marke";}
        else {this.marke=M;}
    }

    public void setBaujahr(int BJ) {
        if (BJ>2010){this.baujahr=BJ;}
        else {this.baujahr=2010;}
    }

    public void setKilometerstand(int Kilometer) {
        if (Kilometer<1000) {this.kilometerstand=1000;}
        else {this.kilometerstand=Kilometer;}
    }

    public String getMarke() {
        return marke;
    }

    public int getBaujahr() {
        return baujahr;
    }

    public int getKilometerstand() {
        return kilometerstand;
    }
    @Override
    protected void finalize() throws Throwable {
        try {
            fahrzeugZaehler--;  // Statisches Attribut RUNTER
            System.out.println("Fahrzeug gelöscht: " + marke +
                    ". Gesamtanzahl: " + fahrzeugZaehler);
        } finally {
            super.finalize();  // NICHT VERGESSEN!
        }
    }

    public static int getFahrzeugZaehler() {
        return fahrzeugZaehler;
    }

    public static void setFahrzeugZaehler(int fahrzeugZaehler) {
        Fahrzeug.fahrzeugZaehler = fahrzeugZaehler;
    }
}
