import javax.swing.JOptionPane;
public static int recursiv (int n) {
    if (n == 1) return 1;
    else if (n == 2) return 1;
    else return (recursiv(n - 1) + recursiv(n - 2));
}
// das war ein test  code zeeile
void main() {
    String s = JOptionPane.showInputDialog("Geben Sie eine Zahl :  ");
    int zahl = Integer.parseInt(s);
    int resultat = recursiv(zahl);
    System.out.println("Das Ergebnis ist : " + resultat);


}