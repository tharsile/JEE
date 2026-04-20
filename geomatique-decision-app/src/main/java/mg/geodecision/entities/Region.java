// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/entities/Region.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.entities;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "regions")
@NamedQueries({
    @NamedQuery(name="Region.findAll", query="SELECT r FROM Region r"),
})
public class Region implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String nom;

    @Column(length = 100)
    private String capitale;

    @Column
    private Long population;

    @Column
    private Double superficie;

    // ── Constructeurs ──────────────────────────────────────────────
    public Region() {}

    public Region(String nom, String capitale, Long population, Double superficie) {
        this.nom        = nom;
        this.capitale   = capitale;
        this.population = population;
        this.superficie = superficie;
    }

    // ── Getters / Setters ──────────────────────────────────────────
    public Long   getId()          { return id; }
    public String getNom()         { return nom; }
    public String getCapitale()    { return capitale; }
    public Long   getPopulation()  { return population; }
    public Double getSuperficie()  { return superficie; }

    public void setId(Long id)               { this.id = id; }
    public void setNom(String nom)           { this.nom = nom; }
    public void setCapitale(String c)        { this.capitale = c; }
    public void setPopulation(Long p)        { this.population = p; }
    public void setSuperficie(Double s)      { this.superficie = s; }
}