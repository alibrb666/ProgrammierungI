package ClaudFahrzeugAufgabe;

public class Verbrenner extends Fahrzeug{
    private String kraftstoffArt ;
    private double tankVolumen;


    //Konstruktor

    public Verbrenner (String marke , int baujahr , int kilometerstand,String kraftstoffArt , double tankVolumen) {
        super(marke, baujahr, kilometerstand);
        this.kraftstoffArt=kraftstoffArt;
        this.tankVolumen=tankVolumen;
    }
    public String getKraftstoffArt () {
        return kraftstoffArt;
    }
    public double getTankVolumen () {
        return tankVolumen;
    }

    public void setTankVolumen(double tankVolumen) {
        this.tankVolumen = tankVolumen;
    }

    public void setKraftstoffArt(String kraftstoffArt) {
        this.kraftstoffArt = kraftstoffArt;
    }
}
