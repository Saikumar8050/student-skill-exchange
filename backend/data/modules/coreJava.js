module.exports = {
  title: 'Core Java',
  skill: 'Java',
  estimatedHours: 18,
  description: 'Learn Java properly: how the JVM works, syntax, object-oriented programming, inheritance, exceptions, collections, strings and modern Java features.',
  objectives: [
    'Explain the JDK, JRE and JVM and how Java code runs',
    'Use primitive types, operators, control flow and arrays',
    'Design classes with encapsulation, inheritance and polymorphism',
    'Handle exceptions correctly',
    'Use collections, generics, strings and lambdas'
  ],
  practiceTask: 'Build a console inventory management application: create Product and Category classes, an abstract Item base class, store products in an ArrayList and a HashMap, handle invalid input with custom exceptions, and print a report sorted by price using a Comparator.',
  referenceUrl: 'https://dev.java/learn/',
  content: [
    {
      heading: 'The Java platform: JDK, JRE and JVM',
      body: `Java follows the idea "write once, run anywhere". You write source code in a .java file. The compiler (javac) turns it into bytecode stored in a .class file, and the Java Virtual Machine (JVM) executes that bytecode on any operating system that has a JVM. The JRE (Java Runtime Environment) is the JVM plus the standard libraries needed to run programs, and the JDK (Java Development Kit) is the JRE plus development tools such as the compiler. To develop you install the JDK.

A Java program starts at the main method. Every piece of code lives inside a class, and a public class must have the same name as its file. Java is statically typed: types are checked at compile time.`,
      code: `// Hello.java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java");
    }
}

// javac Hello.java   -> creates Hello.class
// java Hello         -> runs it`
    },
    {
      heading: 'Types, operators and control flow',
      body: `Java has eight primitive types: byte, short, int, long (whole numbers), float, double (decimals), char (one character) and boolean. Everything else, including String and arrays, is a reference type. Converting a smaller type to a larger one (int to double) happens automatically (widening); the other direction needs an explicit cast and can lose data (narrowing). Dividing two ints gives an int, so 7 / 2 is 3. The var keyword lets the compiler infer a local variable's type.

Operators are arithmetic, comparison, logical (&&, ||, !) and assignment. For objects, == compares references, while the equals() method compares content; use equals() to compare strings. Control flow uses if / else, switch, for, the enhanced for-each loop, while and do-while. Arrays have a fixed size, are zero-indexed and expose their size through the length field.`,
      code: `int a = 7, b = 2;
System.out.println(a / b);          // 3
System.out.println((double) a / b); // 3.5

String s1 = new String("java");
String s2 = "java";
System.out.println(s1 == s2);        // false (different objects)
System.out.println(s1.equals(s2));   // true

int[] marks = {45, 78, 90};
for (int m : marks) {
    System.out.println(m);
}`
    },
    {
      heading: 'Classes, objects and encapsulation',
      body: `A class is a blueprint and an object is an instance created from it with the new keyword. A class contains fields (data), methods (behaviour) and constructors (special methods with the class name that initialise a new object; they can be overloaded with different parameters). this refers to the current object. static members belong to the class itself instead of to each object.

Encapsulation means hiding the internal state: make fields private and expose controlled access through public getters and setters, so the class can validate values. The access modifiers are private (same class), default (same package), protected (package and subclasses) and public (everywhere). Override toString() for readable output and equals() together with hashCode() for meaningful comparison.`,
      code: `public class Student {
    private String name;
    private int marks;
    private static int count = 0;

    public Student(String name, int marks) {
        this.name = name;
        setMarks(marks);
        count++;
    }

    public int getMarks() { return marks; }

    public void setMarks(int marks) {
        if (marks < 0 || marks > 100) {
            throw new IllegalArgumentException("Marks must be 0-100");
        }
        this.marks = marks;
    }

    @Override
    public String toString() { return name + " (" + marks + ")"; }
}`
    },
    {
      heading: 'Inheritance, polymorphism, abstraction and interfaces',
      body: `Inheritance lets a class (the subclass) reuse and extend another (the superclass) using extends; Java allows only one superclass. super calls the parent's constructor or methods. Overriding means a subclass supplies its own version of a parent method, marked with @Override. Overloading is different: several methods with the same name but different parameters in the same class.

Polymorphism means a parent-type reference can hold a child object, and the method that runs is chosen by the real object type at runtime (dynamic dispatch). An abstract class cannot be instantiated and may contain abstract methods with no body that subclasses must implement. An interface defines a contract of methods; a class can implement many interfaces. Use an abstract class to share state and common code among related classes, and an interface to describe a capability that unrelated classes can have. The final keyword stops a variable from being reassigned, a method from being overridden or a class from being extended. Prefer composition ("has-a") over inheritance ("is-a") when a class merely uses another.`,
      code: `abstract class Shape {
    abstract double area();
}

class Circle extends Shape {
    private double r;
    Circle(double r) { this.r = r; }
    @Override double area() { return Math.PI * r * r; }
}

interface Printable { void print(); }

Shape s = new Circle(2);        // polymorphism
System.out.println(s.area());`
    },
    {
      heading: 'Exception handling',
      body: `An exception is an event that disrupts normal execution. All exceptions descend from Throwable, which has two branches: Error (serious JVM problems you should not catch, such as OutOfMemoryError) and Exception. Checked exceptions (for example IOException) must be caught or declared with throws, and the compiler enforces this. Unchecked exceptions extend RuntimeException (NullPointerException, ArrayIndexOutOfBoundsException, IllegalArgumentException) and usually point to programming mistakes.

A try block holds risky code, catch blocks handle specific exception types, and finally always runs, so it is used for cleanup. throw raises an exception and throws in a method signature declares that it may be raised. Try-with-resources closes any resource that implements AutoCloseable automatically. Good practice: catch the most specific type, never silently ignore an exception, and create custom exceptions for business rules.`,
      code: `try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
    String line = br.readLine();
    int value = Integer.parseInt(line);
} catch (NumberFormatException e) {
    System.out.println("Not a number");
} catch (IOException e) {
    System.out.println("File problem: " + e.getMessage());
} finally {
    System.out.println("Done");
}

class InsufficientStockException extends Exception {
    InsufficientStockException(String msg) { super(msg); }
}`
    },
    {
      heading: 'Collections and generics',
      body: `The Collections Framework provides ready-made data structures. A List keeps insertion order and allows duplicates (ArrayList, LinkedList). A Set rejects duplicates (HashSet is unordered, LinkedHashSet keeps insertion order, TreeSet keeps sorted order). A Map stores key-value pairs with unique keys (HashMap, LinkedHashMap, TreeMap). Collections are programmed against their interface type, for example List<String> names = new ArrayList<>().

Generics, written in angle brackets, tell the compiler which type a collection holds. This catches type errors at compile time and removes the need for casts. To sort custom objects, make them implement Comparable (one natural ordering through compareTo) or pass a Comparator for any other ordering. Classes used as keys in a HashMap or elements of a HashSet must override equals() and hashCode() consistently.`,
      code: `List<Integer> marks = new ArrayList<>();
marks.add(45); marks.add(90);

Map<String, Integer> points = new HashMap<>();
points.put("Asha", 120);
for (Map.Entry<String, Integer> e : points.entrySet()) {
    System.out.println(e.getKey() + " = " + e.getValue());
}

students.sort(Comparator.comparingInt(Student::getMarks).reversed());`
    },
    {
      heading: 'Strings, wrapper classes and memory',
      body: `A String is immutable: once created it never changes, and every "modification" creates a new object. Literals are shared in the string pool to save memory. Joining strings repeatedly in a loop is slow, so use StringBuilder, which is mutable. Useful String methods: length, charAt, substring, indexOf, equals, equalsIgnoreCase, compareTo, split, trim and toUpperCase.

Wrapper classes (Integer, Double, Boolean, Character) represent primitives as objects, which collections require. Autoboxing converts between a primitive and its wrapper automatically. Memory is split into the stack (method calls and local variables) and the heap (objects). The garbage collector frees objects that are no longer referenced. Java is always pass-by-value: for objects the value passed is a copy of the reference, so a method can change the object's contents but cannot make the caller's variable point to a different object.`,
      code: `StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) {
    sb.append(i).append(",");
}
System.out.println(sb);        // 0,1,2,

Integer boxed = 10;            // autoboxing
int plain = boxed;             // unboxing
String csv = "java,sql,git";
String[] parts = csv.split(",");`
    },
    {
      heading: 'Lambdas, streams and the road to Spring Boot',
      body: `A lambda expression is a short anonymous function, written (parameters) -> expression, and can be used wherever a functional interface (an interface with a single abstract method, such as Runnable, Comparator or Predicate) is expected. The Stream API processes collections in a pipeline of steps such as filter, map, sorted and collect without writing explicit loops. Optional represents a value that may be absent and helps avoid NullPointerException. Records (Java 16 and later) create compact immutable data classes.

Code is organised in packages and brought in with import. Maven and Gradle manage dependencies and builds, and JUnit is the standard testing library. With a solid grasp of these core topics you are ready for Spring Boot, the most widely used framework for building Java back-end services.`,
      code: `List<Integer> marks = List.of(45, 78, 90, 33, 62);

List<Integer> top = marks.stream()
    .filter(m -> m >= 50)
    .sorted()
    .collect(Collectors.toList());     // [62, 78, 90]

double avg = marks.stream().mapToInt(Integer::intValue).average().orElse(0);

record Point(int x, int y) {}`
    }
  ],
  quiz: [
    { question: 'What does the Java compiler (javac) produce?', options: ['Bytecode in a .class file', 'Machine code for one operating system', 'A .jar file only', 'HTML'], correctIndex: 0 },
    { question: 'Which component actually executes Java bytecode?', options: ['JDK', 'JVM', 'javac', 'IDE'], correctIndex: 1 },
    { question: 'What does 7 / 2 evaluate to when both operands are int?', options: ['3.5', '4', '2', '3'], correctIndex: 3 },
    { question: 'How should you compare the contents of two String objects?', options: ['==', 'equals()', '=', 'compare()'], correctIndex: 1 },
    { question: 'Why are fields usually declared private with public getters and setters?', options: ['Encapsulation: the class controls and validates access to its state', 'It makes the program run faster', 'Java requires it to compile', 'It saves memory'], correctIndex: 0 },
    { question: 'What is the difference between method overriding and overloading?', options: ['They are the same', 'Overloading happens only in interfaces', 'Overriding replaces a parent method in a subclass; overloading uses the same name with different parameters', 'Overriding changes the parameter list'], correctIndex: 2 },
    { question: 'What is polymorphism?', options: ['A class with many fields', 'Using several threads', 'A parent-type reference can refer to a child object and the overridden method of the real object runs', 'Converting a type to String'], correctIndex: 2 },
    { question: 'Which statement about abstract classes is correct?', options: ['They can be instantiated directly', 'They can contain abstract methods that subclasses must implement', 'They cannot have fields', 'A class can extend several abstract classes'], correctIndex: 1 },
    { question: 'Which exception type must be caught or declared with throws?', options: ['NullPointerException', 'IOException', 'ArithmeticException', 'IllegalArgumentException'], correctIndex: 1 },
    { question: 'When does the finally block run?', options: ['Only if an exception is thrown', 'Only if no exception is thrown', 'Almost always, whether or not an exception occurred', 'Never automatically'], correctIndex: 2 },
    { question: 'Which collection rejects duplicate elements?', options: ['HashSet', 'ArrayList', 'LinkedList', 'ArrayDeque'], correctIndex: 0 },
    { question: 'Why must a class used as a HashMap key override both equals() and hashCode()?', options: ['To make the class abstract', 'To allow inheritance', 'To enable generics', 'So that equal objects are found correctly by the hash-based lookup'], correctIndex: 3 },
    { question: 'Why should you use StringBuilder instead of += inside a long loop?', options: ['Strings are immutable, so each += creates a new object', 'StringBuilder is checked at compile time', '+= is not allowed on strings', 'StringBuilder is thread-unsafe by design'], correctIndex: 0 },
    { question: 'What does the stream pipeline marks.stream().filter(m -> m >= 50) do?', options: ['Removes items below 50 from the original list', 'Sorts the list', 'Converts the list to a Set', 'Produces a stream containing only the values that are 50 or more'], correctIndex: 3 }
  ],
  passMarkPercent: 60
};
