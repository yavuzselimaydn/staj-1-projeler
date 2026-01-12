package com.ysa.api.service;

import com.ysa.api.exception.BadRequestException;
import com.ysa.api.exception.FileStorageException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.Delete;
import software.amazon.awssdk.services.s3.model.DeleteObjectsRequest;
import software.amazon.awssdk.services.s3.model.ObjectIdentifier;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import java.net.MalformedURLException;
import java.net.URL;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class FileStorageService {

    private final S3Client s3Client;

    @Value("${aws.s3.bucket}")
    private String bucketName;

    @Value("${aws.s3.region}")
    private String region;

    public String uploadFile(MultipartFile file)  {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Dosya boş olamaz.");
        }

        String originalFileName = file.getOriginalFilename();
        String safeName = originalFileName == null ? "file"
                : Paths.get(originalFileName).getFileName().toString();

        if (file.getContentType() == null || !file.getContentType().startsWith("image/")) {
            throw new BadRequestException("Sadece görüntü dosyaları yüklenebilir.");
        }

        String uniqueFileName = UUID.randomUUID() + "-" + safeName;

        try {
            PutObjectRequest objectRequest = PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(uniqueFileName)
                    .contentType(file.getContentType())
                    .build();

            s3Client.putObject(objectRequest,
                    RequestBody.fromInputStream(file.getInputStream(), file.getSize())
            );

            log.info("S3 yükleme başarılı. Orijinal: {}, S3 Key: {}", originalFileName, uniqueFileName);

            return "https://" + bucketName + ".s3." + region + ".amazonaws.com/" + uniqueFileName;

        } catch (Exception e) {
            log.error("S3 yükleme hatası! Dosya: {}, Hata: {}", originalFileName, e.getMessage());
            throw new FileStorageException("Dosya yüklenirken S3 hatası oluştu. Lütfen tekrar deneyin.", e);
        }
    }

    public void deleteFiles(List<String> keys) {
        if (keys == null || keys.isEmpty()) {
            return;
        }

        try {
            List<ObjectIdentifier> objectsToDelete = keys.stream()
                    .map(key -> ObjectIdentifier.builder().key(key).build())
                    .collect(Collectors.toList());

            Delete deleteRequest = Delete.builder()
                    .objects(objectsToDelete)
                    .quiet(true)
                    .build();

            DeleteObjectsRequest deleteObjectsRequest = DeleteObjectsRequest.builder()
                    .bucket(bucketName)
                    .delete(deleteRequest)
                    .build();

            s3Client.deleteObjects(deleteObjectsRequest);

            log.info("S3'ten {} adet dosya başarıyla silindi. Keys: {}", keys.size(), keys);

        } catch (Exception e) {
            log.error("S3 dosya silme hatası! Keys: {}, Hata: {}", keys, e.getMessage());
            throw new FileStorageException("Dosya silerken S3 hatası oluştu. Lütfen tekrar deneyin.", e);
        }
    }

    public String extractKeyFromUrl(String fileUrl) {
        try {
            URL url = new URL(fileUrl);
            String path = url.getPath();
            return path.substring(1);
        } catch (MalformedURLException e) {
            log.error("Geçersiz S3 URL formatı: {}", fileUrl);
            throw new FileStorageException("Geçersiz S3 URL'si: " + fileUrl, e);
        }
    }
}