import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCustomer } from "@/context/customer-context";
import createBooking from "@/server/customer/create-booking";
import { Dispatch, SetStateAction, SyntheticEvent } from "react";
import { toast } from "sonner";

interface DialogProps {
    businessId: string;
    cartModal: boolean;
    setCartModal: Dispatch<SetStateAction<boolean>>;
}
export function CartDialog({ businessId, cartModal, setCartModal }: DialogProps) {
    const { selectedServices } = useCustomer();

    async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const name = formData.get("name") as string;
        const phone = formData.get("phone") as string;

        if (!name || !phone) return toast.error("Please enter your contact information");

        // Generate a promise for each service based on its specific date/time input
        const bookings = selectedServices.map((service) => {
            const dateStr = formData.get(`date-${service.id}`) as string;
            const timeStr = formData.get(`time-${service.id}`) as string;

            if (!dateStr || !timeStr) throw new Error(`Please select a time for ${service.name}`);

            const date = new Date(`${dateStr}T${timeStr}:00`);
            return createBooking({ name, phone, businessId, serviceId: service.id, date });
        });

        toast.promise(Promise.all(bookings), {
            loading: "Scheduling your sessions...",
            success: (results) => {
                const result = results.find((result) => result && "error" in result);

                if (result && "error" in result) throw new Error(result.message);

                setCartModal(false);
                return "All services booked successfully!";
            },
            error: (err) => err.message || "Something went wrong.",
        });
    }

    return (
        <Dialog open={cartModal} onOpenChange={setCartModal}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <DialogHeader>
                        <DialogTitle>Schedule Your Services</DialogTitle>
                        <DialogDescription>Set a specific date and time for each item in your cart.</DialogDescription>
                    </DialogHeader>

                    {/* Customer Info Section */}
                    <div className="grid grid-cols-2 gap-4 border-b pb-6">
                        <Field>
                            <Label htmlFor="full-name">Full Name</Label>
                            <Input id="full-name" name="name" placeholder="John Doe" required />
                        </Field>
                        <Field>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" required />
                        </Field>
                    </div>

                    {/* Service Scheduling List */}
                    <div className="space-y-4">
                        <Label className="text-muted-foreground text-xs font-bold tracking-widest uppercase">Service Schedule</Label>
                        {selectedServices.map((service) => (
                            <div key={service.id} className="bg-muted/30 space-y-3 rounded-xl border p-4">
                                <div className="flex items-center justify-between">
                                    <h4 className="text-sm font-bold">{service.name}</h4>
                                    <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-[10px] font-medium">{service.duration} mins</span>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label className="text-[10px]">Date</Label>
                                        <Input name={`date-${service.id}`} defaultValue={new Date().toISOString().slice(11, 16)} type="date" required className="h-8 text-xs" />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-[10px]">Time</Label>
                                        <Input name={`time-${service.id}`} defaultValue={new Date().toTimeString()} type="time" required className="h-8 text-xs" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <DialogFooter className="pt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="submit" className="bg-black px-8 text-white">
                            Confirm All Bookings
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
