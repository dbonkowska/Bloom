package dbonkowska.bloom.backend.openapi;

import io.swagger.v3.oas.models.Operation;
import org.springdoc.core.customizers.OperationCustomizer;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.method.HandlerMethod;

// springdoc derives operationIds from method names alone and numbers clashes (list_1 … list_7)
// in scan order, so the generated frontend client's names would shift when a controller is added.
@Component
public class OperationIdCustomizer implements OperationCustomizer {

    private static final String CONTROLLER_SUFFIX = "Controller";

    @Override
    public Operation customize(Operation operation, HandlerMethod handlerMethod) {
        String controller = handlerMethod.getBeanType().getSimpleName();
        String domain = controller.endsWith(CONTROLLER_SUFFIX)
            ? controller.substring(0, controller.length() - CONTROLLER_SUFFIX.length())
            : controller;
        String method = handlerMethod.getMethod().getName();
        return operation.operationId(StringUtils.uncapitalize(domain) + StringUtils.capitalize(method));
    }
}
