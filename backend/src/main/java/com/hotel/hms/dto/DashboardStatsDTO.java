package com.hotel.hms.dto;

import java.util.List;

public class DashboardStatsDTO {
    private Double totalRevenue;
    private Double occupancyRate;
    private Long activeBookings;
    private Long customerCount;
    private List<MonthlyRevenueDTO> monthlyRevenue;
    private List<BookingDTO> recentBookings;
    private List<StatusCountDTO> statusCounts;

    public DashboardStatsDTO() {}

    public DashboardStatsDTO(Double totalRevenue, Double occupancyRate, Long activeBookings, Long customerCount, List<MonthlyRevenueDTO> monthlyRevenue, List<BookingDTO> recentBookings, List<StatusCountDTO> statusCounts) {
        this.totalRevenue = totalRevenue;
        this.occupancyRate = occupancyRate;
        this.activeBookings = activeBookings;
        this.customerCount = customerCount;
        this.monthlyRevenue = monthlyRevenue;
        this.recentBookings = recentBookings;
        this.statusCounts = statusCounts;
    }

    public Double getTotalRevenue() { return totalRevenue; }
    public void setTotalRevenue(Double totalRevenue) { this.totalRevenue = totalRevenue; }

    public Double getOccupancyRate() { return occupancyRate; }
    public void setOccupancyRate(Double occupancyRate) { this.occupancyRate = occupancyRate; }

    public Long getActiveBookings() { return activeBookings; }
    public void setActiveBookings(Long activeBookings) { this.activeBookings = activeBookings; }

    public Long getCustomerCount() { return customerCount; }
    public void setCustomerCount(Long customerCount) { this.customerCount = customerCount; }

    public List<MonthlyRevenueDTO> getMonthlyRevenue() { return monthlyRevenue; }
    public void setMonthlyRevenue(List<MonthlyRevenueDTO> monthlyRevenue) { this.monthlyRevenue = monthlyRevenue; }

    public List<BookingDTO> getRecentBookings() { return recentBookings; }
    public void setRecentBookings(List<BookingDTO> recentBookings) { this.recentBookings = recentBookings; }

    public List<StatusCountDTO> getStatusCounts() { return statusCounts; }
    public void setStatusCounts(List<StatusCountDTO> statusCounts) { this.statusCounts = statusCounts; }

    public static DashboardStatsDTOBuilder builder() {
        return new DashboardStatsDTOBuilder();
    }

    public static class DashboardStatsDTOBuilder {
        private Double totalRevenue;
        private Double occupancyRate;
        private Long activeBookings;
        private Long customerCount;
        private List<MonthlyRevenueDTO> monthlyRevenue;
        private List<BookingDTO> recentBookings;
        private List<StatusCountDTO> statusCounts;

        DashboardStatsDTOBuilder() {}

        public DashboardStatsDTOBuilder totalRevenue(Double totalRevenue) { this.totalRevenue = totalRevenue; return this; }
        public DashboardStatsDTOBuilder occupancyRate(Double occupancyRate) { this.occupancyRate = occupancyRate; return this; }
        public DashboardStatsDTOBuilder activeBookings(Long activeBookings) { this.activeBookings = activeBookings; return this; }
        public DashboardStatsDTOBuilder customerCount(Long customerCount) { this.customerCount = customerCount; return this; }
        public DashboardStatsDTOBuilder monthlyRevenue(List<MonthlyRevenueDTO> monthlyRevenue) { this.monthlyRevenue = monthlyRevenue; return this; }
        public DashboardStatsDTOBuilder recentBookings(List<BookingDTO> recentBookings) { this.recentBookings = recentBookings; return this; }
        public DashboardStatsDTOBuilder statusCounts(List<StatusCountDTO> statusCounts) { this.statusCounts = statusCounts; return this; }

        public DashboardStatsDTO build() {
            return new DashboardStatsDTO(totalRevenue, occupancyRate, activeBookings, customerCount, monthlyRevenue, recentBookings, statusCounts);
        }
    }

    public static class MonthlyRevenueDTO {
        private String month;
        private Double revenue;

        public MonthlyRevenueDTO() {}

        public MonthlyRevenueDTO(String month, Double revenue) {
            this.month = month;
            this.revenue = revenue;
        }

        public String getMonth() { return month; }
        public void setMonth(String month) { this.month = month; }

        public Double getRevenue() { return revenue; }
        public void setRevenue(Double revenue) { this.revenue = revenue; }

        public static MonthlyRevenueDTOBuilder builder() {
            return new MonthlyRevenueDTOBuilder();
        }

        public static class MonthlyRevenueDTOBuilder {
            private String month;
            private Double revenue;

            MonthlyRevenueDTOBuilder() {}

            public MonthlyRevenueDTOBuilder month(String month) { this.month = month; return this; }
            public MonthlyRevenueDTOBuilder revenue(Double revenue) { this.revenue = revenue; return this; }

            public MonthlyRevenueDTO build() {
                return new MonthlyRevenueDTO(month, revenue);
            }
        }
    }

    public static class StatusCountDTO {
        private String status;
        private Long count;

        public StatusCountDTO() {}

        public StatusCountDTO(String status, Long count) {
            this.status = status;
            this.count = count;
        }

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }

        public Long getCount() { return count; }
        public void setCount(Long count) { this.count = count; }

        public static StatusCountDTOBuilder builder() {
            return new StatusCountDTOBuilder();
        }

        public static class StatusCountDTOBuilder {
            private String status;
            private Long count;

            StatusCountDTOBuilder() {}

            public StatusCountDTOBuilder status(String status) { this.status = status; return this; }
            public StatusCountDTOBuilder count(Long count) { this.count = count; return this; }

            public StatusCountDTO build() {
                return new StatusCountDTO(status, count);
            }
        }
    }
}
