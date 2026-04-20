// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/filters/CorsFilter.java
// Autorise React (localhost:3000) à appeler WildFly (localhost:8080)
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.filters;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.*;
import java.io.IOException;

@WebFilter("/api/*")
public class CorsFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest  request  = (HttpServletRequest)  req;
        HttpServletResponse response = (HttpServletResponse) res;

        // ── Origines autorisées ──────────────────────────────────
        // En production : remplacer * par votre domaine réel
        response.setHeader("Access-Control-Allow-Origin",  "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
        response.setHeader("Access-Control-Allow-Credentials", "true");
        response.setHeader("Access-Control-Max-Age", "3600");

        // ── Pré-vol OPTIONS : répondre directement 200 ───────────
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            return;
        }

        chain.doFilter(req, res);
    }

    @Override public void init(FilterConfig f) {}
    @Override public void destroy() {}
}