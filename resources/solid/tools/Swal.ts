import NativeSwal from "sweetalert2";

export const Swal = NativeSwal.mixin({
  buttonsStyling: false,
  customClass: {
    confirmButton: "btn btn-primary",
    cancelButton: "btn btn-secondary",
  },
  confirmButtonText: "OK",
});

export const WarningSwal = Swal.mixin({
  icon: "warning",
  confirmButtonColor: "var(--danger)",
});

export const SuccessSwal = Swal.mixin({
  icon: "success",
  confirmButtonColor: "var(--success)",
});
