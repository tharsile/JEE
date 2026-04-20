// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/rest/RegionResource.java
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.rest;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import mg.geodecision.dao.RegionDAO;
import mg.geodecision.entities.Region;
import java.util.List;

@Path("/regions")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class RegionResource {

    @EJB private RegionDAO regionDAO;

    // GET /api/regions
    @GET
    public Response getAll() {
        List<Region> list = regionDAO.findAll();
        return Response.ok(list).build();
    }

    // GET /api/regions/{id}
    @GET
    @Path("/{id}")
    public Response getById(@PathParam("id") Long id) {
        Region r = regionDAO.findById(id);
        if (r == null)
            return Response.status(Response.Status.NOT_FOUND)
                           .entity("{\"error\":\"Région introuvable\"}").build();
        return Response.ok(r).build();
    }

    // POST /api/regions
    @POST
    public Response create(Region region) {
        Region created = regionDAO.create(region);
        return Response.status(Response.Status.CREATED).entity(created).build();
    }

    // PUT /api/regions/{id}
    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Region region) {
        Region existing = regionDAO.findById(id);
        if (existing == null)
            return Response.status(Response.Status.NOT_FOUND)
                           .entity("{\"error\":\"Région introuvable\"}").build();
        region.setId(id);
        Region updated = regionDAO.update(region);
        return Response.ok(updated).build();
    }

    // DELETE /api/regions/{id}
    @DELETE
    @Path("/{id}")
    public Response delete(@PathParam("id") Long id) {
        Region existing = regionDAO.findById(id);
        if (existing == null)
            return Response.status(Response.Status.NOT_FOUND)
                           .entity("{\"error\":\"Région introuvable\"}").build();
        regionDAO.delete(id);
        return Response.ok("{\"deleted\":true}").build();
    }
}
