package ProbeKLausurVererbung;

public class Kaefig {
    private double ccm;
    private Tier bewohner;

    public Kaefig (double ccm){
        this.ccm=ccm;
        this.bewohner=null;
    }
    public void setBewohner (Tier bewohner) {
        this.bewohner=bewohner;
        System.out.println("Bewohner erfolgreich im Kaefig reingetan");
    }


    public String getArtbewohner () {
        if (bewohner instanceof Vogel){return "Das ist Vogeeel " ;}
        if (bewohner instanceof Hase){return "Das ist Haseeeeee";}
        else if (bewohner == null){return "Kein Tier vorhanden";}
        return "Error";
    }

    public void InfoDisplay (Tier bewohner){
        System.out.println("Info : " + "\n art des Tieres " + getArtbewohner() + "\n Geschlecht ist " + bewohner.geschlecht + "\n ");
    }
}
