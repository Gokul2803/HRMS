import React, { useState, useEffect } from 'react';
import { DollarSign, Plus, Trash2, Upload, Calendar, MapPin, Receipt } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import toast from 'react-hot-toast';

interface Bill {
  id: string;
  amount: number;
  description: string;
  image: string;
  category: string;
}

interface AllowanceForm {
  date: Date;
  kilometers: number;
  hotelExpense: number;
  otherExpenses: number;
  bills: Bill[];
  notes: string;
}

const Allowance: React.FC = () => {
  const [formData, setFormData] = useState<AllowanceForm>({
    date: new Date(),
    kilometers: 0,
    hotelExpense: 0,
    otherExpenses: 0,
    bills: [],
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [kmRate, setKmRate] = useState(8); // Rate per kilometer

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 5,
    onDrop: (acceptedFiles) => {
      acceptedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const newBill: Bill = {
            id: Date.now().toString(),
            amount: 0,
            description: file.name,
            image: reader.result as string,
            category: 'other',
          };
          setFormData(prev => ({
            ...prev,
            bills: [...prev.bills, newBill]
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  });

  const calculateTotal = () => {
    const kmAmount = formData.kilometers * kmRate;
    const billsAmount = formData.bills.reduce((sum, bill) => sum + bill.amount, 0);
    return kmAmount + formData.hotelExpense + formData.otherExpenses + billsAmount;
  };

  const updateBill = (id: string, updates: Partial<Bill>) => {
    setFormData(prev => ({
      ...prev,
      bills: prev.bills.map(bill => 
        bill.id === id ? { ...bill, ...updates } : bill
      )
    }));
  };

  const removeBill = (id: string) => {
    setFormData(prev => ({
      ...prev,
      bills: prev.bills.filter(bill => bill.id !== id)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.kilometers === 0) {
      toast.error('Please enter the distance traveled');
      return;
    }

    setIsSubmitting(true);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Allowance claim submitted successfully!');
      
      // Reset form
      setFormData({
        date: new Date(),
        kilometers: 0,
        hotelExpense: 0,
        otherExpenses: 0,
        bills: [],
        notes: '',
      });
    } catch (error) {
      toast.error('Failed to submit claim. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalAmount = calculateTotal();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Daily Allowance (DA)</h1>
          <p className="text-gray-600">Submit your daily allowance claims</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Current Rate</p>
          <p className="text-xl font-bold text-primary-600">₹{kmRate}/km</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 text-primary-500 mr-2" />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <DatePicker
                selected={formData.date}
                onChange={(date: Date | null) => date && setFormData(prev => ({ ...prev, date }))}
                className="input-field"
                maxDate={new Date()}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Distance Traveled (km)</label>
              <input
                type="number"
                value={formData.kilometers}
                onChange={(e) => setFormData(prev => ({ ...prev, kilometers: parseFloat(e.target.value) || 0 }))}
                className="input-field"
                placeholder="Enter distance"
                min="0"
                step="0.1"
              />
            </div>
          </div>
        </div>

        {/* Expenses */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <DollarSign className="w-5 h-5 text-primary-500 mr-2" />
            Expenses
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hotel Expense (₹)</label>
              <input
                type="number"
                value={formData.hotelExpense}
                onChange={(e) => setFormData(prev => ({ ...prev, hotelExpense: parseFloat(e.target.value) || 0 }))}
                className="input-field"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Other Expenses (₹)</label>
              <input
                type="number"
                value={formData.otherExpenses}
                onChange={(e) => setFormData(prev => ({ ...prev, otherExpenses: parseFloat(e.target.value) || 0 }))}
                className="input-field"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        </div>

        {/* Bills Upload */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Receipt className="w-5 h-5 text-primary-500 mr-2" />
            Bills & Receipts
          </h3>
          
          <div
            {...getRootProps()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer mb-6"
          >
            <input {...getInputProps()} />
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">
              <span className="font-medium text-primary-600">Click to upload</span> or drag and drop
              </p>
            <p className="text-sm text-gray-500">PNG, JPG, PDF up to 10MB each</p>
          </div>

          {/* Bills List */}
          {formData.bills.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-medium text-gray-700">Uploaded Bills</h4>
              {formData.bills.map((bill) => (
                <div key={bill.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                  <img
                    src={bill.image}
                    alt="Bill"
                    className="w-16 h-16 object-cover rounded border border-gray-200"
                  />
                  
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={bill.description}
                      onChange={(e) => updateBill(bill.id, { description: e.target.value })}
                      className="input-field text-sm"
                      placeholder="Bill description"
                    />
                    
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        value={bill.amount}
                        onChange={(e) => updateBill(bill.id, { amount: parseFloat(e.target.value) || 0 })}
                        className="input-field text-sm"
                        placeholder="Amount"
                        min="0"
                        step="0.01"
                      />
                      
                      <select
                        value={bill.category}
                        onChange={(e) => updateBill(bill.id, { category: e.target.value })}
                        className="input-field text-sm"
                      >
                        <option value="food">Food</option>
                        <option value="transport">Transport</option>
                        <option value="accommodation">Accommodation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => removeBill(bill.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Notes</h3>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            rows={3}
            className="input-field"
            placeholder="Add any additional notes or explanations..."
          />
        </div>

        {/* Summary */}
        <div className="card bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Claim Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Distance Allowance ({formData.kilometers} km × ₹{kmRate})</span>
              <span className="font-medium">₹{(formData.kilometers * kmRate).toFixed(2)}</span>
            </div>
            
            {formData.hotelExpense > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Hotel Expense</span>
                <span className="font-medium">₹{formData.hotelExpense.toFixed(2)}</span>
              </div>
            )}
            
            {formData.otherExpenses > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Other Expenses</span>
                <span className="font-medium">₹{formData.otherExpenses.toFixed(2)}</span>
              </div>
            )}
            
            {formData.bills.length > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Bills Total</span>
                <span className="font-medium">₹{formData.bills.reduce((sum, bill) => sum + bill.amount, 0).toFixed(2)}</span>
              </div>
            )}
            
            <div className="border-t pt-3">
              <div className="flex justify-between text-lg font-bold">
                <span>Total Claim Amount</span>
                <span className="text-primary-600">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || formData.kilometers === 0}
            className="btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </div>
            ) : (
              'Submit Claim'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Allowance;
