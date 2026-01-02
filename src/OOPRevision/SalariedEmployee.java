package OOPRevision;

public class SalariedEmployee extends Employee implements Displayable{
    //Attribute
    private double Salary ;
    private double Bonus ;
    private double Deduction;
    //leerer KOnstruktor
    public SalariedEmployee () {}
    //KOnstruktor mit Parameter
    public SalariedEmployee(String name , String address , int ssn , Gender sex, double salary , double bonus , double deduction) {
      super(name, address, ssn, sex);
      this.setSalary(salary);
      this.setBonus(bonus);
      this.setDeduction(deduction);
    }
    public void setSalary(double salary) {
        if (salary < 1000) {
            Salary = 1000;
        } else {
            Salary = salary;
        }
    }
    public void setBonus(double bonus) {if (bonus<100){Bonus=100;}else {
        Bonus = bonus;
    }
    }

    public void setDeduction(double deduction) {if (deduction>0){Deduction=0;}else{
        Deduction = deduction;
    }
    }

    public double getSalary() {
        return Salary;
    }

    public double getBonus() {
        return Bonus;
    }

    public double getDeduction() {
        return Deduction;
    }
    @Override
    public double earning () {
        return ((Salary+Bonus)+Deduction);
    }
    @Override
    public void DisplayAllDetails(){
        System.out.println("Name : " + getName() +
                "\n SSN : " + getSSN() +
                " \n Adresse : " + getAddress() +
                " \n Gender : " + getSex() );
    }
    public void DisplayEarning () {
        System.out.println("Earning a : " + earning());
    }
}
