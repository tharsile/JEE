// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/services/ZoneService.java
// EJB existant — on ajoute creerZone() et modifierZone() si absent
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.service;

import jakarta.ejb.*;
import mg.geodecision.dao.ZoneDAO;
import mg.geodecision.entities.Zone;

@Stateless
public class ZoneService {

    @EJB private ZoneDAO zoneDAO;

    public Zone creerZone(Zone zone) {
        valider(zone);
        return zoneDAO.create(zone);
    }

    public Zone modifierZone(Zone zone) {
        valider(zone);
        return zoneDAO.update(zone);
    }

    public void supprimerZone(Long id) {
        zoneDAO.delete(id);
    }

    private void valider(Zone z) {
        if (z.getNom() == null || z.getNom().isBlank())
            throw new IllegalArgumentException("Le nom est obligatoire");
        if (z.getLat() == null || z.getLon() == null)
            throw new IllegalArgumentException("Les coordonnées sont obligatoires");
        if (z.getLat() < -26 || z.getLat() > -12)
            throw new IllegalArgumentException("Latitude hors de Madagascar");
        if (z.getLon() < 43  || z.getLon() > 51)
            throw new IllegalArgumentException("Longitude hors de Madagascar");
    }
}
