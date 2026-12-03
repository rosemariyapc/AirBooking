
from django.urls import path
from .views import (
    BookingListCreateView,
    BookingDetailView,
    BookingCancelView,
    BookingPaymentView,
    AdminRefundView,
)

urlpatterns = [
    path('', BookingListCreateView.as_view(), name='booking-list-create'),
    path('<int:pk>/', BookingDetailView.as_view(), name='booking-detail'),
    path('<int:pk>/cancel/', BookingCancelView.as_view(), name='booking-cancel'),
    path('<int:pk>/pay/', BookingPaymentView.as_view(), name='booking-payment'),
    path('<int:pk>/refund/', AdminRefundView.as_view(), name='admin-booking-refund'),
]
