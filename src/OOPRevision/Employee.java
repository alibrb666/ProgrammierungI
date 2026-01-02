package OOPRevision;
enum Gender{male,femal,divers};

public abstract class Employee {
    //Attribute der Superclass
private String Name;
private String Address;
private int SSN ;
private Gender Sex;
// leere Konstruktor
public Employee () {
}
//Konstruktor mit Parameter
public Employee (String name , String address , int ssn , Gender sex) {
    setName(name);
    setAddress(address);
    setSex(sex);
    setSSN(ssn);
}
//Setter
public void setName (String name){
    if (name==null||name.trim().isEmpty())
    {
        Name="Default Name ";
    }
    else {
        Name=name;
    }
}
    public void setAddress(String address) {
        if (address==null||address.trim().isEmpty())
        {
            Address="Default Adresse ";
        }
        else {
            Address=address;
        }
    }

    public void setSSN(int ssn) {
        if (ssn<0)
        {
            SSN=1;
        }
        else {
            SSN=ssn;
        }
    }

    public void setSex(Gender sex) {
    Sex = sex;
    }
//Getter
    public String getAddress() {
        return Address;
    }

    public int getSSN() {
        return SSN;
    }

    public Gender getSex() {
        return Sex;
    }
    public String getName() {
        return Name;
    }
    public abstract double earning ();
}
