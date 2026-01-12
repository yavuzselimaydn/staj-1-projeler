package com.ysa.api.mapper;

import com.ysa.api.dto.request.CreateProductRequestDTO;
import com.ysa.api.model.*; // Entity'ler
import java.util.List;
import java.util.stream.Collectors;

public class ProductMapper {

    public static void mapComplexFields(Product product, CreateProductRequestDTO request) {

        // 1. Editor Data
        if (request.editor_description() != null) {
            ProductEditorData editorData = product.getEditorData();
            if (editorData == null) {
                editorData = new ProductEditorData();
                editorData.setProduct(product);
                product.setEditorData(editorData);
            }

            editorData.setHeading(request.editor_description().heading());
            editorData.setContent(request.editor_description().content());

            editorData.getHighlights().clear();
            if (request.editor_description().highlights() != null) {
                editorData.getHighlights().addAll(request.editor_description().highlights());
            }

            if (request.editor_description().callout() != null) {
                var calloutDto = request.editor_description().callout();
                editorData.setCalloutTitle(calloutDto.title());
                editorData.setCalloutContent(calloutDto.content());
                editorData.setCalloutIcon(calloutDto.icon());
                editorData.setCalloutColor(calloutDto.color());
            }
        }

        // 2. Features
        if (request.features_list() != null) {
            List<ProductFeature> features = request.features_list().stream().map(dto -> {
                ProductFeature feature = new ProductFeature();
                feature.setTitle(dto.title());
                feature.setDescription(dto.desc());
                feature.setIcon(dto.icon());
                feature.setProduct(product);
                return feature;
            }).collect(Collectors.toList());
            product.getFeatures().addAll(features);
        }

        // 3. Tech Details
        if (request.tech_details() != null) {
            product.setFileTree(request.tech_details().file_tree());

            if (request.tech_details().requirements() != null) {
                List<ProductRequirement> reqs = request.tech_details().requirements().stream().map(dto -> {
                    ProductRequirement req = new ProductRequirement();
                    req.setLabel(dto.label());
                    req.setValue(dto.value());
                    req.setProduct(product);
                    return req;
                }).collect(Collectors.toList());
                product.getRequirements().addAll(reqs);
            }

            if (request.tech_details().dependencies() != null) {
                List<ProductDependency> deps = request.tech_details().dependencies().stream().map(dto -> {
                    ProductDependency dep = new ProductDependency();
                    dep.setName(dto.name());
                    dep.setVer(dto.ver());
                    dep.setDescription(dto.desc());
                    dep.setProduct(product);
                    return dep;
                }).collect(Collectors.toList());
                product.getDependencies().addAll(deps);
            }
        }
    }
}