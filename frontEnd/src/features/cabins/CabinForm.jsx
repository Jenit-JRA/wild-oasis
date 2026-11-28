
import { useEffect } from "react";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin, updateCabin } from "../../services/apiCabins";
import { useModal } from "../../ui/Modal";
import FormRow from "../../ui/FormRow";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  min-width: 0;

  input,
  textarea {
    width: 100%;
    padding: 1rem 1.2rem;
    border: 1px solid var(--color-grey-300);
    border-radius: 5px;
    font: inherit;
    font-size: 1.4rem;
    background-color: var(--color-grey-0);
    color: var(--color-grey-700);
    transition: border-color 0.2s;

    &:focus {
      outline: none;
      border-color: var(--color-brand-600);
    }
  }

  input[type="file"] {
    padding: 0.8rem;
    cursor: pointer;
  }

  textarea {
    min-height: 10rem;
    resize: vertical;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.6rem 2rem;
  width: 100%;
  min-width: 0;

  & > * {
    min-width: 0;
    width: 100%;
  }

  input {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.4rem;
  }
`;

const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1.2rem;
  padding-top: 1.6rem;
  border-top: 1px solid var(--color-grey-200);

  @media (max-width: 480px) {
    flex-direction: column-reverse;

    button {
      width: 100%;
    }
  }
`;

const Button = styled.button`
  border: none;
  border-radius: 5px;
  padding: 1rem 1.8rem;
  font-size: 1.4rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: var(--color-brand-600);
  color: white;

  &:hover:not(:disabled) {
    background-color: var(--color-brand-700);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const CancelButton = styled(Button)`
  background-color: var(--color-grey-100);
  color: var(--color-grey-700);

  &:hover:not(:disabled) {
    background-color: var(--color-grey-200);
  }
`;

const SectionTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--color-grey-700);
  margin: 0;
`;

const ErrorMessage = styled.p`
  color: var(--color-red-700);
  font-size: 1.2rem;
  margin-top: -1rem;
`;

function CabinForm({ cabinToEdit }) {
    const { close } = useModal();
    const queryClient = useQueryClient();

    const isEditCabin = Boolean(cabinToEdit);

    const {
        register,
        handleSubmit,
        reset,
        getValues,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            regularPrice: "",
            maxCapacity: "",
            discount: 0,
            description: "",
        },
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (data) => {
            if (isEditCabin) {
                return updateCabin(cabinToEdit?._id, data);
            }

            return createCabin(data);
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cabin"],
            });

            reset();
            close();
        },

        onError: (error) => {
            console.error("Cabin save error:", error);
        },
    });

    useEffect(() => {
        if (cabinToEdit) {
            reset({
                name: cabinToEdit.name,
                regularPrice: cabinToEdit.regularPrice,
                maxCapacity: cabinToEdit.maxCapacity,
                discount: cabinToEdit.discount,
                description: cabinToEdit.description,
                image: undefined,
            });
        } else {
            reset({
                name: "",
                regularPrice: "",
                maxCapacity: "",
                discount: 0,
                description: "",
                image: undefined,
            });
        }
    }, [cabinToEdit, reset]);

    function onSubmit(data) {
        mutate(data);
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>
            <SectionTitle>
                {isEditCabin ? "Update cabin details" : "Add a new cabin"}
            </SectionTitle>

            <FormGrid>
                <FormRow label="Cabin name" error={errors.name?.message} orientation="vertical">
                    <input
                        type="text"
                        placeholder="Enter cabin name"
                        // disabled={isPending}
                        {...register("name", {
                            required: "Cabin name is required",
                            minLength: {
                                value: 2,
                                message: "Name must contain at least 2 characters",
                            },
                        })}
                    />
                </FormRow>

                <FormRow
                    label="Regular price"
                    error={errors.regularPrice?.message}
                    orientation="vertical"
                >
                    <input
                        type="number"
                        placeholder="Enter cabin price"
                        disabled={isPending}
                        {...register("regularPrice", {
                            valueAsNumber: true,
                            required: "Price is required",
                            min: {
                                value: 1,
                                message: "Price must be at least 1",
                            },
                        })}
                    />
                </FormRow>

                <FormRow
                    label="Maximum capacity"
                    error={errors.maxCapacity?.message}
                    orientation="vertical"
                >
                    <input
                        type="number"
                        placeholder="Enter maximum guests"
                        disabled={isPending}
                        {...register("maxCapacity", {
                            valueAsNumber: true,
                            required: "Capacity is required",
                            min: {
                                value: 1,
                                message: "Capacity must be at least 1",
                            },
                        })}
                    />
                </FormRow>

                <FormRow label="Discount" error={errors.discount?.message}
                    orientation="vertical">
                    <input
                        type="number"
                        placeholder="Enter discount"
                        disabled={isPending}
                        {...register("discount", {
                            valueAsNumber: true,
                            required: "Discount is required",
                            min: {
                                value: 0,
                                message: "Discount cannot be negative",
                            },
                            validate: (value) =>
                                value < getValues("regularPrice") ||
                                "Discount must be less than regular price",
                        })}
                    />
                </FormRow>
            </FormGrid>

            <FormRow label="Cabin image"
                orientation="vertical">
                <input
                    type="file"
                    accept="image/*"
                    disabled={isPending}
                    {...register("image", {
                        validate: (files) => {
                            if (!files?.length) return true;

                            return (
                                files[0].size <= 5 * 1024 * 1024 ||
                                "Image must be smaller than 5 MB"
                            );
                        },
                    })}
                />
                {errors.image?.message && (
                    <ErrorMessage>{errors.image.message}</ErrorMessage>
                )}
            </FormRow>

            <FormRow label="Description"
                orientation="vertical">
                <textarea
                    placeholder="Describe the cabin and its facilities..."
                    disabled={isPending}
                    {...register("description", {
                        required: "Description is required",
                    })}
                />
            </FormRow>

            <FormActions>
                <CancelButton
                    type="button"
                    onClick={close}
                    disabled={isPending}
                >
                    Cancel
                </CancelButton>

                <Button type="submit" disabled={isPending}>
                    {isPending
                        ? "Saving..."
                        : isEditCabin
                            ? "Update cabin"
                            : "Create cabin"}
                </Button>
            </FormActions>
        </Form>
    );
}

export default CabinForm;
