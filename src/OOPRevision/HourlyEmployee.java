package OOPRevision;

public class HourlyEmployee extends Employee implements Displayable{
    private double Houre_rate ;
    private int Number_of_hours;
    //Konstruktor leer
    public HourlyEmployee (){}
    public HourlyEmployee(String name ,String address , int ssn  , Gender sex ,double Houre_rate , int Number_of_houres){
        super(name,address,ssn,sex);
        this.setHoure_rate(Houre_rate);
        this.setNumber_of_hours(Number_of_houres);
    }
    public void setHoure_rate (double Houre_rate) {
        if (Houre_rate<5){this.Houre_rate=5.5;}else {this.Houre_rate=Houre_rate;}
    }
    public void setNumber_of_hours (int Number_of_hours) {if (Number_of_hours<20){this.Number_of_hours=20;}else {this.Number_of_hours=Number_of_hours;}}
    //Abstract Class from Superclass
    @Override
    public double earning () {
        return Houre_rate * Number_of_hours ;
    }
    public double getEarning () {
        return earning();
    }
    @Override
    public void DisplayAllDetails () {
        System.out.println("Name : " + getName() +
                "\n SSN : " + getSSN() +
                " \n Adresse : " + getAddress() +
                " \n Gender : " + getSex() );

    }
    @Override
    public void DisplayEarning () {
        System.out.println( "Houre Rate : " + getHoure_rate() +
                " \n Number of Hours  " + getNumber_of_hours() +
                " \n Earning " + getEarning());
    }

    public double getHoure_rate() {
        return Houre_rate;
    }

    public int getNumber_of_hours() {
        return Number_of_hours;
    }
}
