import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

// Static mock hook to satisfy the form wiring requirement
export function useSubmitContact() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: Record<string, string>) => {
      // Mock API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { success: true, data };
    },
    onSuccess: () => {
      toast({
        title: "Message sent",
        description: "Thank you for reaching out. Our team will get back to you shortly.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive"
      });
    }
  });
}
