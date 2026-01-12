package com.ysa.api.utils;

import com.ysa.api.model.Product;
import com.ysa.api.model.ProductImage;
import com.ysa.api.service.FileStorageService; // Service'i buraya enjekte edeceğiz
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Component // Spring bunu yönetsin, böylece FileStorageService'i kullanabiliriz
@RequiredArgsConstructor
public class ProductImageHelper {

    private final FileStorageService fileStorageService;

    public void uploadImages(Product product, List<MultipartFile> files, Integer requestThumbIndex) {
        if (files != null && !files.isEmpty()) {

            int thumbIndex = (requestThumbIndex != null
                    && requestThumbIndex >= 0
                    && requestThumbIndex < files.size())
                    ? requestThumbIndex : 0;

            List<ProductImage> images = IntStream.range(0, files.size())
                    .parallel()
                    .mapToObj(i -> {

                            String url = fileStorageService.uploadFile(files.get(i));

                            ProductImage img = new ProductImage();
                            img.setImageUrl(url);
                            img.setThumbnail(i == thumbIndex);
                            img.setProduct(product);
                            return img;

                    }).collect(Collectors.toList());

            product.getImages().addAll(images);
        }
    }
}