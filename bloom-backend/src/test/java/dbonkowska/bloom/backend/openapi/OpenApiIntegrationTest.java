package dbonkowska.bloom.backend.openapi;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.context.ImportTestcontainers;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.postgresql.PostgreSQLContainer;

import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ImportTestcontainers
class OpenApiIntegrationTest {

    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17");

    @Autowired MockMvc mvc;

    @Test
    void operationIdsArePrefixedWithTheControllerDomain() throws Exception {
        mvc.perform(get("/v3/api-docs"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.paths['/api/calendar'].get.operationId").value("calendarList"))
            .andExpect(jsonPath("$.paths['/api/workouts'].get.operationId").value("workoutList"))
            .andExpect(jsonPath("$.paths['/api/planned-sessions/{id}/complete'].patch.operationId").value("plannedSessionComplete"))
            .andExpect(jsonPath("$.paths['/api/programs/{programId}/cycles'].post.operationId").value("programCycleCreate"))
            .andExpect(jsonPath("$.paths['/api/body-measurements/{id}'].get.operationId").value("bodyMeasurementGetById"));
    }

    @Test
    void noOperationIdCarriesASpringdocDeduplicationSuffix() throws Exception {
        mvc.perform(get("/v3/api-docs"))
            .andExpect(jsonPath("$.paths.*.*.operationId", everyItem(matchesPattern("[a-z][A-Za-z]*"))));
    }
}
