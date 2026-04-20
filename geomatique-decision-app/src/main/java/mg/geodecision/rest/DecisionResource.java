// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/rest/DecisionResource.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.rest;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import mg.geodecision.entities.Zone;

@Path("/decisions")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class DecisionResource {

    @EJB private DecisionService decisionService;

    // POST /api/decisions/analyser
    @POST
    @Path("/analyser")
    public Response analyser(Zone zone) {
        DecisionResult result = decisionService.analyser(zone);
        return Response.ok(result).build();
    }

    // GET /api/decisions/historique
    @GET
    @Path("/historique")
    public Response historique() {
        return Response.ok(decisionService.getHistorique()).build();
    }
}