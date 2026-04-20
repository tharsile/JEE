// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/dao/ZoneDAO.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.dao;

import jakarta.ejb.Stateless;
import jakarta.persistence.*;
import mg.geodecision.entities.Zone;
import java.util.List;

@Stateless
public class ZoneDAO {

    @PersistenceContext(unitName = "geodecisionPU")
    private EntityManager em;

    public Zone create(Zone z) {
        em.persist(z);
        return z;
    }

    public Zone findById(Long id) {
        return em.find(Zone.class, id);
    }

    public List<Zone> findAll() {
        return em.createNamedQuery("Zone.findAll", Zone.class).getResultList();
    }

    public List<Zone> findByRisque(String risque) {
        return em.createNamedQuery("Zone.findByRisque", Zone.class)
                 .setParameter("risque", risque)
                 .getResultList();
    }

    public List<Zone> findByRegion(String region) {
        return em.createNamedQuery("Zone.findByRegion", Zone.class)
                 .setParameter("region", region)
                 .getResultList();
    }

    public Zone update(Zone z) {
        return em.merge(z);
    }

    public void delete(Long id) {
        Zone z = findById(id);
        if (z != null) em.remove(z);
    }
}