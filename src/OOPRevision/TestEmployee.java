package OOPRevision;

import java.util.ArrayList;

public class TestEmployee {
    static void main() {
        System.out.println("====================Beginn Test====================");
        ArrayList<Employee> employeesliste = new ArrayList<>();
        SalariedEmployee Ali = new SalariedEmployee("Ali" ,"C2 11 Mannheim",20052025,Gender.male,3500,500,-100);
        System.out.println("Ali erfolgreich angemeldet : ");
        Ali.DisplayAllDetails();
        Ali.DisplayEarning();
        employeesliste.add(Ali);
        System.out.println("===============================================================");
        HourlyEmployee Mahmoud = new HourlyEmployee("Mahmoud","Schulstrasse 1 Darmstadt",20012025,Gender.divers,20,100);
        System.out.println("Mahmoud erfolgreich angemeldet : ");
        Mahmoud.DisplayAllDetails();
        Mahmoud.DisplayEarning();
        employeesliste.add(Mahmoud);
        System.out.println("===============================================================");
        ComissionEmployee Saad = new ComissionEmployee("Saad","Schulstrasse 1 Darmstadt",20002025,Gender.male,100,2.5);
        System.out.println("Saad erfolgreich angemeldet : ");
        Saad.DisplayAllDetails();
        Saad.DisplayEarning();
        employeesliste.add(Saad);
        System.out.println("===============================================================");
        BasePlusCommission_Employee Youssef = new BasePlusCommission_Employee("Youssef","Takkadoum , Youssoufia ",19612025,Gender.male,150,5,2500);
        Youssef.DisplayAllDetails();
        Youssef.DisplayEarning();
        employeesliste.add(Youssef);
        System.out.println("===============================================================");
        HourlyEmployee defaul_t = new HourlyEmployee("","",-2,Gender.femal,-132,67);
        defaul_t.DisplayAllDetails();
        defaul_t.DisplayEarning();
        employeesliste.add(defaul_t);
        System.out.println("Numbers of Employees : "+employeesliste.size());
        for (int i = 0; i < employeesliste.size() ; i++) {
            System.out.println("Employee N " + (i+1) +":  " +employeesliste.get(i).getSex());
            if (i==0){Ali.DisplayAllDetails();} else if (i==1) {
                Mahmoud.DisplayEarning();
            } else if (i==2) {
                Saad.DisplayAllDetails();
            }else if (i==3) {Youssef.DisplayAllDetails();}
            else {defaul_t.DisplayAllDetails();}
        }








    }
}