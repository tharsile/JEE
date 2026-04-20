// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/entities/Zone.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.entities;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "zones")
@NamedQueries({
    @NamedQuery(name="Zone.findAll",       query="SELECT z FROM Zone z"),
    @NamedQuery(name="Zone.findByRisque",  query="SELECT z FROM Zone z WHERE z.risque = :risque"),
    @NamedQuery(name="Zone.findByRegion",  query="SELECT z FROM Zone z WHERE z.region = :region"),
})
public class Zone implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nom;

    @Column(nullable = false)
    private Double lat;

    @Column(nullable = false)
    private Double lon;

    @Column(nullable = false, length = 20)
    private String type;      // URBAIN, COTIER, FORET, MONTAGNE, AGRICOLE, RURAL

    @Column(nullable = false, length = 20)
    private String risque;    // CRITIQUE, ELEVE, MOYEN, FAIBLE

    @Column(length = 100)
    private String region;

    @Column(length = 255)
    private String desc;

    // ── Constructeurs ──────────────────────────────────────────────
    public Zone() {}

    public Zone(String nom, Double lat, Double lon, String type, String risque, String region, String desc) {
        this.nom    = nom;
        this.lat    = lat;
        this.lon    = lon;
        this.type   = type;
        this.risque = risque;
        this.region = region;
        this.desc   = desc;
    }

    // ── Getters / Setters ──────────────────────────────────────────
    public Long   getId()     { return id; }
    public String getNom()    { return nom; }
    public Double getLat()    { return lat; }
    public Double getLon()    { return lon; }
    public String getType()   { return type; }
    public String getRisque() { return risque; }
    public String getRegion() { return region; }
    public String getDesc()   { return desc; }

    public void setId(Long id)         { this.id = id; }
    public void setNom(String nom)     { this.nom = nom; }
    public void setLat(Double lat)     { this.lat = lat; }
    public void setLon(Double lon)     { this.lon = lon; }
    public void setType(String type)   { this.type = type; }
    public void setRisque(String r)    { this.risque = r; }
    public void setRegion(String r)    { this.region = r; }
    public void setDesc(String desc)   { this.desc = desc; }
}
