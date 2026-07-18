package com.hotel.hms.dto;

import java.time.LocalDateTime;

public class PaymentDTO {
    private Long id;
    private Long bookingId;
    private Double amount;
    private LocalDateTime paymentDate;
    private String paymentMethod;
    private String paymentStatus;
    private String transactionId;

    public PaymentDTO() {}

    public PaymentDTO(Long id, Long bookingId, Double amount, LocalDateTime paymentDate, String paymentMethod, String paymentStatus, String transactionId) {
        this.id = id;
        this.bookingId = bookingId;
        this.amount = amount;
        this.paymentDate = paymentDate;
        this.paymentMethod = paymentMethod;
        this.paymentStatus = paymentStatus;
        this.transactionId = transactionId;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public LocalDateTime getPaymentDate() { return paymentDate; }
    public void setPaymentDate(LocalDateTime paymentDate) { this.paymentDate = paymentDate; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public static PaymentDTOBuilder builder() {
        return new PaymentDTOBuilder();
    }

    public static class PaymentDTOBuilder {
        private Long id;
        private Long bookingId;
        private Double amount;
        private LocalDateTime paymentDate;
        private String paymentMethod;
        private String paymentStatus;
        private String transactionId;

        PaymentDTOBuilder() {}

        public PaymentDTOBuilder id(Long id) { this.id = id; return this; }
        public PaymentDTOBuilder bookingId(Long bookingId) { this.bookingId = bookingId; return this; }
        public PaymentDTOBuilder amount(Double amount) { this.amount = amount; return this; }
        public PaymentDTOBuilder paymentDate(LocalDateTime paymentDate) { this.paymentDate = paymentDate; return this; }
        public PaymentDTOBuilder paymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; return this; }
        public PaymentDTOBuilder paymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; return this; }
        public PaymentDTOBuilder transactionId(String transactionId) { this.transactionId = transactionId; return this; }

        public PaymentDTO build() {
            return new PaymentDTO(id, bookingId, amount, paymentDate, paymentMethod, paymentStatus, transactionId);
        }
    }
}
