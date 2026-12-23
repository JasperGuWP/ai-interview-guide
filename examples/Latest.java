import java.util.*;

// Each argument is ticket:version:status. See cases.json for the input contract.
class Latest {
    record Event(String ticket, int version, String status) {}
    record Key(String ticket, int version) {}

    public static void main(String[] args) {
        Map<String, Event> best = new LinkedHashMap<>();
        Map<Key, String> seen = new HashMap<>();
        for (String item : args) {
            String[] parts = item.split(":");
            Event e = new Event(parts[0], Integer.parseInt(parts[1]), parts[2]);
            String old = seen.putIfAbsent(new Key(e.ticket(), e.version()), e.status());
            if (old != null && !old.equals(e.status())) {
                System.out.println("CONFLICT");
                return;
            }
            best.merge(e.ticket(), e, (a, b) -> a.version() > b.version() ? a : b);
        }
        best.values().forEach(e ->
            System.out.println(e.ticket() + ":" + e.version() + ":" + e.status()));
    }
}