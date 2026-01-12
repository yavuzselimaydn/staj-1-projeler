package com.ysa.api.service;

import com.ysa.api.dto.request.CreateReviewRequestDTO;
import com.ysa.api.dto.response.AdminReviewResponseDTO;
import com.ysa.api.dto.response.ReviewResponseDTO;
import com.ysa.api.exception.BadRequestException;
import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.model.Product;
import com.ysa.api.model.Review;
import com.ysa.api.model.User;
import com.ysa.api.repository.ProductRepository;
import com.ysa.api.repository.ReviewRepository;
import com.ysa.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    // --- YORUMLARI GETİR ---
    @Transactional(readOnly = true)
    public List<ReviewResponseDTO> getReviewsByProduct(Long productId) {
        // Ürün var mı kontrolü (Opsiyonel ama iyi olur)
        if (!productRepository.existsById(productId)) {
            throw new ResourceNotFoundException("Ürün bulunamadı ID: " + productId);
        }

        return reviewRepository.findByProductIdOrderByCreatedAtDesc(productId)
                .stream()
                .map(ReviewResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // --- YORUM EKLE ---
    @Transactional
    public ReviewResponseDTO addReview(Long productId, CreateReviewRequestDTO request) {
        // 1. Giriş yapmış kullanıcıyı bul
        String currentUsername = getCurrentUsername();

        // 2. Ürünü bul
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün bulunamadı ID: " + productId));

        // --- YENİ EKLENECEK KONTROL BLOĞU ---
        // 3. Kullanıcı daha önce yorum yapmış mı?
        boolean alreadyReviewed = reviewRepository.existsByProductIdAndUsername(productId, currentUsername);
        if (alreadyReviewed) {
            throw new BadRequestException(
                    "Bu ürüne daha önce yorum yaptınız. Mevcut yorumunuzu güncelleyebilirsiniz."
            );
        }

        // 3. Kullanıcı zaten yorum yapmış mı? (İsteğe bağlı, şimdilik kapalı kalsın)
        // if(reviewRepository.findByProductIdAndUsername(productId, currentUsername).isPresent()){
        //    throw new BadRequestException("Bu ürüne zaten yorum yaptınız.");
        // }

        // 4. Yorumu oluştur ve kaydet
        Review review = new Review();
        review.setProduct(product);
        review.setUsername(currentUsername);
        review.setRating(request.rating());
        review.setContent(request.content());

        reviewRepository.save(review);

        // 5. Ürünün ortalamasını güncelle
        updateProductRating(product);

        return ReviewResponseDTO.fromEntity(review);
    }

    // --- YORUM GÜNCELLE ---
    @Transactional
    public ReviewResponseDTO updateReview(Long reviewId, CreateReviewRequestDTO request) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Yorum bulunamadı ID: " + reviewId));

        // Yorumu yapan kişi ile şu anki kişi aynı mı?
        String currentUsername = getCurrentUsername();
        if (!review.getUsername().equals(currentUsername)) {
            throw new BadRequestException("Bu yorumu düzenleme yetkiniz yok.");
        }

        // Verileri güncelle
        review.setRating(request.rating());
        review.setContent(request.content());
        reviewRepository.save(review);

        // Ortalamayı tekrar hesapla
        updateProductRating(review.getProduct());

        return ReviewResponseDTO.fromEntity(review);
    }

    // --- YORUM SİL ---
    @Transactional
    public void deleteReview(Long reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Yorum bulunamadı ID: " + reviewId));

        String currentUsername = getCurrentUsername();
        User currentUser = userRepository.findByUsername(currentUsername).orElseThrow();

        // Admin her yorumu silebilir, kullanıcı sadece kendi yorumunu silebilir
        if (!review.getUsername().equals(currentUsername) && !currentUser.isAdmin()) {
            throw new BadRequestException("Bu yorumu silme yetkiniz yok.");
        }

        Product product = review.getProduct();
        reviewRepository.delete(review);

        // Ortalamayı tekrar hesapla
        updateProductRating(product);
    }

    @Transactional(readOnly = true)
    public List<AdminReviewResponseDTO> getAllReviews() {
        return reviewRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .map(AdminReviewResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // --- YARDIMCI METOTLAR ---

    // Ürünün ortalama puanını ve yorum sayısını hesaplayıp product tablosuna yazar
    private void updateProductRating(Product product) {
        List<Review> reviews = reviewRepository.findByProductIdOrderByCreatedAtDesc(product.getId());

        if (reviews.isEmpty()) {
            product.setRating(0.0);
            product.setReviewCount(0);
        } else {
            double average = reviews.stream()
                    .mapToInt(Review::getRating)
                    .average()
                    .orElse(0.0);

            // Virgülden sonra tek hane kalsın (Örn: 4.567 -> 4.6)
            double roundedAverage = Math.round(average * 10.0) / 10.0;

            product.setRating(roundedAverage);
            product.setReviewCount(reviews.size());
        }
        productRepository.save(product);
    }

    private String getCurrentUsername() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails) {
            return ((UserDetails) principal).getUsername();
        }
        return principal.toString();
    }
}