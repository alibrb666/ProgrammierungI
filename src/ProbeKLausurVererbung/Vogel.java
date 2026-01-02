package ProbeKLausurVererbung;

public class Vogel extends Tier{
    private String federFarbe ;
    private String artDesTieres;
    public Vogel (char geschlecht ,int gewicht , int groesse , String federFarbe,String artDesTieres) {
        super(geschlecht,gewicht,groesse);
        this.federFarbe=federFarbe;
        this.artDesTieres=artDesTieres;
    }
    public void setFederFarbe (String federFarbe) {
        this.federFarbe=federFarbe;
    }
    public String getFederFarbe () {
        return federFarbe;
    }
    public void setArtDesTieres (String artDesTieres){
        this.artDesTieres=artDesTieres;
    }
    public String getArtDesTieres () {
        return artDesTieres;
    }
}
