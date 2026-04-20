// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/services/DecisionService.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.service;

import jakarta.ejb.Stateless;
import mg.geodecision.entities.Zone;
import java.util.*;

@Stateless
public class DecisionService {

    // Historique en mémoire (à persister en BDD si besoin)
    private static final List<DecisionResult> historique = new ArrayList<>();

    public DecisionResult analyser(Zone zone) {
        int score;
        String decision;

        switch (zone.getRisque()) {
            case "CRITIQUE":
                score    = 100;
                decision = "🔴 ALERTE CRITIQUE — Intervention immédiate requise en zone ["
                           + zone.getNom() + "]. Mobiliser toutes les équipes d'urgence !";
                break;
            case "ELEVE":
                score    = 75;
                decision = "🟠 ALERTE ÉLEVÉE — Intervention urgente en zone ["
                           + zone.getNom() + "]. Envoyer une équipe dans les 24h.";
                break;
            case "MOYEN":
                score    = 50;
                decision = "🟡 SURVEILLANCE RENFORCÉE — Zone ["
                           + zone.getNom() + "]. Augmenter la fréquence des contrôles.";
                break;
            default:
                score    = 25;
                decision = "🟢 ZONE SOUS CONTRÔLE — ["
                           + zone.getNom() + "]. Maintenir la surveillance habituelle.";
        }

        DecisionResult result = new DecisionResult(
            zone.getNom(), zone.getType(), zone.getRisque(),
            score, decision,
            zone.getLat() + ", " + zone.getLon()
        );

        historique.add(result);
        return result;
    }

    public List<DecisionResult> getHistorique() {
        return Collections.unmodifiableList(historique);
    }
}