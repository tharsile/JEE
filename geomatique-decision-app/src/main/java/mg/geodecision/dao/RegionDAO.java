// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/dao/RegionDAO.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.dao;

import jakarta.ejb.Stateless;
import jakarta.persistence.*;
import mg.geodecision.entities.Region;
import java.util.List;

@Stateless
public class RegionDAO {

    @PersistenceContext(unitName = "geodecisionPU")
    private EntityManager em;

    public Region create(Region r) {
        em.persist(r);
        return r;
    }

    public Region findById(Long id) {
        return em.find(Region.class, id);
    }

    public List<Region> findAll() {
        return em.createNamedQuery("Region.findAll", Region.class).getResultList();
    }

    public Region update(Region r) {
        return em.merge(r);
    }

    public void delete(Long id) {
        Region r = findById(id);
        if (r != null) em.remove(r);
    }
}