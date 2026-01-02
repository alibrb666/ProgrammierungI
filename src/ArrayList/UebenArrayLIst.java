package ArrayList;

import java.util.ArrayList;
import java.util.List;

public class UebenArrayLIst {
    static void main() {
        ArrayList<String> List = new ArrayList<>();
        List.add("Alilo");
        List.add("Saadinho");
        List.add("Alilo ");
        List.add("Alilo");
        List.add("Saadinho");
        System.out.println(List);
        for (int i = 0; i < List.size(); i++) {
            List.remove("Alilo");
            List.remove("Alilo ");
        }
        System.out.println(List);
        System.out.println(List.contains("Alilo"));
        List.clear();
        System.out.println(List);
        boolean istLeer = List.isEmpty();
        System.out.println("Ist die LIste Leer : " + istLeer);
    }
}