package OOPRevision;

public class BasePlusCommission_Employee extends ComissionEmployee implements Displayable  {
    public double Base ;

    public BasePlusCommission_Employee (String name , String address , int ssn , Gender sex, double gross_Sales , double commision_rate , double Base) {
        super(name,address,ssn,sex,gross_Sales,commision_rate);
        this.Base=Base;
    }
    public void setBase (double base) {
            this.Base=base;
    }
    @Override
    public double earning () {
        return Base + (Commision_rate*Gross_Sales) ;
    }
    @Override
    public void DisplayAllDetails() {
        super.DisplayAllDetails();
    }
    @Override
    public void DisplayEarning () {
        System.out.println( "Houre Rate : " + Gross_Sales +
                " \n Number of Hours  " + Commision_rate +
                " \n Base salary : " + Base+
                " \n Earning " + earning());
    }

}
