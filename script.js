import java.util.Scanner;

public class ITServicesPortal {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("================================");
        System.out.println("       IT SERVICES PORTAL       ");
        System.out.println("================================");

        while (true) {

            System.out.println("\n1. Dashboard");
            System.out.println("2. Service Catalog");
            System.out.println("3. Ticket Management");
            System.out.println("4. Service Requests");
            System.out.println("5. Asset Management");
            System.out.println("6. Client Management");
            System.out.println("7. Exit");

            System.out.print("\nEnter your choice: ");

            int choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:
                    System.out.println("Dashboard");
                    System.out.println("Total Services: 6");
                    System.out.println("Open Tickets: 12");
                    break;

                case 2:
                    System.out.println("Service Catalog");
                    System.out.println("1. Software Installation");
                    System.out.println("2. Hardware Support");
                    System.out.println("3. Network Support");
                    System.out.println("4. Technical Support");
                    break;

                case 3:
                    System.out.println("Ticket Management");
                    System.out.println("Ticket 101 - Pending");
                    System.out.println("Ticket 102 - Completed");
                    break;

                case 4:
                    System.out.println("Service Request");

                    System.out.print("Enter your name: ");
                    String name = sc.nextLine();

                    System.out.print("Enter your issue: ");
                    String issue = sc.nextLine();

                    System.out.println("Request submitted successfully!");
                    System.out.println("Name: " + name);
                    System.out.println("Issue: " + issue);
                    break;

                case 5:
                    System.out.println("Asset Management");
                    System.out.println("Computer - Available");
                    System.out.println("Printer - Available");
                    break;

                case 6:
                    System.out.println("Client Management");
                    System.out.println("Manage Client Details");
                    break;

                case 7:
                    System.out.println("Thank you!");
                    sc.close();
                    return;

                default:
                    System.out.println("Invalid choice!");
            }
        }
    }
}