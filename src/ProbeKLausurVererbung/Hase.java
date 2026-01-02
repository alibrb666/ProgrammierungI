package ProbeKLausurVererbung;

public class Hase extends Tier{
    private String fellFarbe ;
    private String artDesTieres;

    public Hase (char geschlecht ,int gewicht , int groesse , String fellFarbe,String artDesTieres){
        super(geschlecht,gewicht,groesse);
        this.fellFarbe=fellFarbe;
    }
}
