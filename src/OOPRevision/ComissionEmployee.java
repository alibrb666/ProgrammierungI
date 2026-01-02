package OOPRevision;

public class ComissionEmployee extends Employee implements Displayable{
    public double Gross_Sales ;
    public double Commision_rate ;

    public ComissionEmployee () {}
    public ComissionEmployee (String name , String address , int ssn , Gender sex , double gross_Sales , double commision_rate) {
        super(name,address,ssn,sex);
        Gross_Sales=gross_Sales;
        Commision_rate=commision_rate;
    }

    public void setGross_Sales(double sales) {
        Gross_Sales = sales;
    }

    public void setCommision_rate(double rate) {
        Commision_rate = rate;
    }
    @Override
    public double earning () {
        return Gross_Sales * Commision_rate ;
    }
    @Override
    public void DisplayAllDetails () {
        System.out.println( "Name : " + getName() +
                "\n SSN : " + getSSN() +
                " \n Adresse : " + getAddress() +
                " \n Gender : " + getSex() );
    }
    @Override
    public void DisplayEarning () {
        System.out.println("Earning : " + earning());
    }

}
