// ════════════════════════════════════════════════════════════════════
// src/main/java/mg/geodecision/rest/JaxRsConfig.java
// Active JAX-RS sur /api/*
// ════════════════════════════════════════════════════════════════════
package mg.geodecision.rest;

import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.core.Application;

@ApplicationPath("/api")
public class JaxRsConfig extends Application {}

