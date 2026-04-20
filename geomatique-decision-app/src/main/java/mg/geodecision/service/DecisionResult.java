// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/services/DecisionResult.java
// DTO retourné au front
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.service;

public class DecisionResult {

    private String zone;
    private String type;
    private String risque;
    private int    score;
    private String decision;
    private String coords;

    public DecisionResult() {}

    public DecisionResult(String zone, String type, String risque,
                          int score, String decision, String coords) {
        this.zone     = zone;
        this.type     = type;
        this.risque   = risque;
        this.score    = score;
        this.decision = decision;
        this.coords   = coords;
    }

    public String getZone()     { return zone; }
    public String getType()     { return type; }
    public String getRisque()   { return risque; }
    public int    getScore()    { return score; }
    public String getDecision() { return decision; }
    public String getCoords()   { return coords; }

    public void setZone(String z)     { this.zone = z; }
    public void setType(String t)     { this.type = t; }
    public void setRisque(String r)   { this.risque = r; }
    public void setScore(int s)       { this.score = s; }
    public void setDecision(String d) { this.decision = d; }
    public void setCoords(String c)   { this.coords = c; }
}