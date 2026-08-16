package identity.generator.DTO;

import java.util.List;

public record BatchUploadResultDto(int successCount,
                                   int failureCount,
                                   List<RowError> failedRows) {


    public static record RowError(int rowNumber, String reason) {
    }
}
