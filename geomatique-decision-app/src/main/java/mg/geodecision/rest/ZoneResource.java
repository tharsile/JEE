// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/rest/ZoneResource.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.rest;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import mg.geodecision.dao.ZoneDAO;
import mg.geodecision.entities.Zone;
import java.util.List;

@Path("/zones")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ZoneResource {

    @EJB private ZoneService zoneService;
    @EJB private ZoneDAO     zoneDAO;

    // GET /api/zones  ou  GET /api/zones?risque=CRITIQUE  ou  ?region=Analamanga
    @GET
    public Response getAll(
        @QueryParam("risque") String risque,
        @QueryParam("region") String region
    ) {
        List<Zone> result;
        if (risque != null && !risque.isEmpty())
            result = zoneDAO.findByRisque(risque);
        else if (region != null && !region.isEmpty())
            result = zoneDAO.findByRegion(region);
        else
            result = zoneDAO.findAll();
        return Response.ok(result).build();
    }

    // GET /api/zones/{id}
    @GET
    @Path("/{id}")
    public Response getById(@PathParam("id") Long id) {
        Zone z = zoneDAO.findById(id);
        if (z == null)
            return Response.status(Response.Status.NOT_FOUND)
                           .entity("{\"error\":\"Zone introuvable\"}").build();
        return Response.ok(z).build();
    }

    // POST /api/zones
    @POST
    public Response create(Zone zone) {
        Zone created = zoneService.creerZone(zone);
        return Response.status(Response.Status.CREATED).entity(created).build();
    }

    // PUT /api/zones/{id}
    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Zone zone) {
        Zone existing = zoneDAO.findById(id);
        if (existing == null)
            return Response.status(Response.Status.NOT_FOUND)
                           .entity("{\"error\":\"Zone introuvable\"}").build();
        zone.setId(id);
        Zone updated = zoneService.modifierZone(zone);
        return Response.ok(updated).build();
    }

    // DELETE /api/zones/{id}
    @DELETE
    @Path("/{id}")
    public Response delete(@PathParam("id") Long id) {
        Zone existing = zoneDAO.findById(id);
        if (existing == null)
            return Response.status(Response.Status.NOT_FOUND)
                           .entity("{\"error\":\"Zone introuvable\"}").build();
        zoneDAO.delete(id);
        return Response.ok("{\"deleted\":true}").build();
    }
}